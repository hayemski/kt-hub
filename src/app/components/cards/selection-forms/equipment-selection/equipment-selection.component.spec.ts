import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TEST_IMPORTS, testCard } from 'src/app/testing/test-helpers';
import { EquipmentSelectionComponent } from './equipment-selection.component';

describe('EquipmentSelectionComponent', () => {
  let component: EquipmentSelectionComponent;
  let fixture: ComponentFixture<EquipmentSelectionComponent>;
  const items: any[] = [{ id: 1 }, { id: 2 }];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [EquipmentSelectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EquipmentSelectionComponent);
    component = fixture.componentInstance;
    component.card = testCard();
    component.equipment = items;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit the selected item', () => {
    const emitted: unknown[] = [];
    component.equipmentEmitter.subscribe((v: unknown) => emitted.push(v));
    component.weaponForm.get('wEquipment')?.setValue(items[1]);
    expect(emitted).toEqual([items[1]]);
  });

  it('should clear the selection when the list changes', () => {
    component.weaponForm.get('wEquipment')?.setValue(items[0]);
    component.ngOnChanges({
      equipment: { previousValue: items, currentValue: [], firstChange: false, isFirstChange: () => false },
    });
    expect(component.weaponForm.get('wEquipment')?.value).toBeNull();
  });
});
