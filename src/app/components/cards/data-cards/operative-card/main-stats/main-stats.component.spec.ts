import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SymbolReplace } from 'src/app/utils/pipes/symbolReplace';
import { TEST_IMPORTS } from 'src/app/testing/test-helpers';
import { CardsService } from 'src/app/services/cards.service';
import { WeaponsComponent } from '../weapons/weapons.component';
import { MainStatsComponent } from './main-stats.component';

describe('MainStatsComponent', () => {
  let component: MainStatsComponent;
  let fixture: ComponentFixture<MainStatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [MainStatsComponent, WeaponsComponent, SymbolReplace],
    }).compileComponents();

    fixture = TestBed.createComponent(MainStatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should follow card updates from the service', () => {
    TestBed.inject(CardsService).updateCard({ name: 'Sergeant' });
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Sergeant');
  });

  it('should stop listening to the service after being destroyed', () => {
    const service = TestBed.inject(CardsService);
    const before = service.card$.observed;
    fixture.destroy();
    expect(before).toBe(true);
    expect(service.card$.observed).toBe(false);
  });
});
