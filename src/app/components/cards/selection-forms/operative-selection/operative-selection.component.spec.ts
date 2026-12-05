import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TEST_IMPORTS } from 'src/app/testing/test-helpers';
import { CardsService } from 'src/app/services/cards.service';
import {
  OperativeSelectionComponent,
  parseMovement,
} from './operative-selection.component';

const operative = (opname: string, M = '3[CIRCLE]') => ({
  opname,
  M,
  APL: 2,
  GA: 1,
  DF: 3,
  SV: '3+',
  W: 12,
  abilities: [],
  uniqueactions: [],
  weapons: [],
});

describe('parseMovement', () => {
  it('strips symbol tokens', () => {
    expect(parseMovement('3[CIRCLE]')).toBe('3');
  });

  it('keeps values without a symbol token', () => {
    expect(parseMovement('-')).toBe('-');
  });

  it('handles missing values', () => {
    expect(parseMovement(undefined)).toBe('');
  });
});

describe('OperativeSelectionComponent', () => {
  let service: CardsService;
  let fixture: ComponentFixture<OperativeSelectionComponent>;
  const fireteams = [
    { fireteamname: 'Team A', operatives: [operative('Alpha')] },
    { fireteamname: 'Team B', operatives: [operative('Bravo', '-')] },
  ];

  function create() {
    const f = TestBed.createComponent(OperativeSelectionComponent);
    f.componentInstance.weaponForm = service.weaponForm;
    f.componentInstance.fireteams = fireteams;
    f.detectChanges();
    return f;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [OperativeSelectionComponent],
    }).compileComponents();

    service = TestBed.inject(CardsService);
    fixture = create();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should update the card when an operative is selected', () => {
    service.weaponForm.get('wOperative')?.setValue(fireteams[1].operatives[0] as any);
    expect(service.card.name).toBe('Bravo');
    expect(service.card.movement).toBe('-');
  });

  it('should ignore a cleared operative', () => {
    service.weaponForm.get('wOperative')?.setValue('');
    expect(service.card.name).toBe('');
  });

  it('should not stack subscriptions when recreated', () => {
    fixture.destroy();
    create().destroy();
    const live = create();
    const spy = jest.spyOn(service, 'updateCard');
    service.weaponForm.get('wOperative')?.setValue(fireteams[0].operatives[0] as any);
    expect(spy).toHaveBeenCalledTimes(1);
    live.destroy();
  });
});
