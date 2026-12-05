import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SymbolReplace } from 'src/app/utils/pipes/symbolReplace';
import { TEST_IMPORTS, testCard } from 'src/app/testing/test-helpers';
import { EquipmentCardComponent } from './equipment-card.component';

describe('EquipmentCardComponent', () => {
  let component: EquipmentCardComponent;
  let fixture: ComponentFixture<EquipmentCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [EquipmentCardComponent, SymbolReplace],
    }).compileComponents();

    fixture = TestBed.createComponent(EquipmentCardComponent);
    component = fixture.componentInstance;
    component.card = testCard();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show placeholders instead of undefined when no equipment is selected', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Equipment Name');
    expect(text).not.toContain('undefined');
  });
});
