import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TEST_IMPORTS } from 'src/app/testing/test-helpers';
import { CardsService } from 'src/app/services/cards.service';
import { CssUtilsService } from 'src/app/services/css-utils.service';
import { ScreenType } from 'src/app/models/screen-type';
import allData from 'src/app/data/compendium.json';
import { CardsComponent, toFileName } from './cards.component';

describe('toFileName', () => {
  it('falls back when the name is missing', () => {
    expect(toFileName(undefined)).toBe('card.png');
    expect(toFileName('  ')).toBe('card.png');
  });

  it('removes characters invalid in file names', () => {
    expect(toFileName('Sgt: "Brutus" <A/B>')).toBe('Sgt Brutus AB.png');
  });
});

describe('CardsComponent', () => {
  let component: CardsComponent;
  let fixture: ComponentFixture<CardsComponent>;
  let service: CardsService;

  const findKillTeam = (name: string): any =>
    allData.flatMap((f: any) => f.killteams).find((kt: any) => kt.killteamname === name);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [CardsComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    service = TestBed.inject(CardsService);
    fixture = TestBed.createComponent(CardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should list operatives from every fireteam of a kill team', () => {
    const sm = findKillTeam('Space Marines');
    const total = sm.fireteams.reduce((n: number, ft: any) => n + ft.operatives.length, 0);
    expect(sm.fireteams.length).toBeGreaterThan(1);

    component.selectionForm.get('wKillTeam')?.setValue(sm);

    expect(component.operatives.length).toBe(total);
    expect(component.fireteams).toBe(sm.fireteams);
  });

  it('should reset the kill team when the faction changes', () => {
    const faction: any = allData[0];
    component.selectionForm.get('wFaction')?.setValue(faction);
    component.selectionForm.get('wKillTeam')?.setValue(faction.killteams[0]);
    expect(component.ploys.length).toBeGreaterThan(0);

    component.selectionForm.get('wFaction')?.setValue(allData[1]);

    expect(component.selectionForm.get('wKillTeam')?.value).toBe('');
    expect(component.operatives).toEqual([]);
    expect(component.ploys).toEqual([]);
  });

  it('should clear card content but keep layout when the kill team changes', () => {
    service.updateCard({ name: 'Old', svgBckg: 'death-guard', width: 500 });
    component.changeTacops({ title: 'Old op' });

    component.selectionForm.get('wKillTeam')?.setValue(findKillTeam('Death Guard'));

    expect(component.card.name).toBe('');
    expect(component.card.tacops).toBeUndefined();
    expect(component.card.svgBckg).toBe('death-guard');
    expect(component.card.width).toBe(500);
  });

  it('should store a selected tac op in card.tacops', () => {
    const op: any = { title: 'Seize Ground' };
    component.changeTacops(op);
    expect(component.card.tacops).toBe(op);
  });

  it('should receive the mobile screen type', () => {
    TestBed.inject(CssUtilsService).setScreenType(ScreenType.mobile);
    expect(component.screenType).toBe(ScreenType.mobile);
  });
});

describe('CardsComponent steps', () => {
  let component: CardsComponent;
  const killTeams: any[] = allData.flatMap((f: any) => f.killteams);
  const withTacops = killTeams.find((kt) => kt.tacops?.length);
  const withoutTacops = killTeams.find((kt) => !kt.tacops?.length);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [CardsComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
    const fixture = TestBed.createComponent(CardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should ignore the Tac Op type when the kill team has none', () => {
    component.selectionForm.get('wKillTeam')?.setValue(withoutTacops);
    component.setCardType('tacops');
    expect(component.cardType).not.toBe('tacops');
  });

  it('should fall back to Operative when switching to a team without Tac Ops', () => {
    component.selectionForm.get('wKillTeam')?.setValue(withTacops);
    component.setCardType('tacops');
    expect(component.cardType).toBe('tacops');

    component.selectionForm.get('wKillTeam')?.setValue(withoutTacops);

    expect(component.cardType).toBe('operative');
    expect(component.tacopsReset).toBe(true);
  });

  it('should only use the Dual layout for operatives on desktop', () => {
    const screen = TestBed.inject(CssUtilsService);
    component.dual = true;
    component.setCardType('ploy');
    screen.setScreenType(ScreenType.largeDesktop);
    expect(component.isDual).toBe(false);

    component.setCardType('operative');
    expect(component.isDual).toBe(true);
    expect(component.totalWidth).toBe(630 * 2 + 30);

    screen.setScreenType(ScreenType.mobile);
    expect(component.isDual).toBe(false);
  });

  it('should count finished steps and enable export only with an item', () => {
    const faction: any = allData[0];
    component.selectionForm.get('wFaction')?.setValue(faction);
    component.selectionForm.get('wKillTeam')?.setValue(faction.killteams[0]);
    component.setCardType('ploy');
    expect(component.hasItem).toBe(false);
    expect(component.stepsDone).toBe(3);

    component.changePloySelect({ ployname: 'Into the Breach' });
    expect(component.hasItem).toBe(true);
    expect(component.stepsDone).toBe(4);
  });

  it('should only accept valid hex colours', () => {
    component.setHexColor('#2C4562');
    expect(component.backgroundColor).toBe('#2c4562');
    component.setHexColor('blue');
    expect(component.backgroundColor).toBe('#2c4562');
  });
});
