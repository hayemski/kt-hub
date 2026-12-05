import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TEST_IMPORTS, testCard } from 'src/app/testing/test-helpers';
import { PloySelectionComponent } from './ploy-selection.component';

describe('PloySelectionComponent', () => {
  let component: PloySelectionComponent;
  let fixture: ComponentFixture<PloySelectionComponent>;
  const items: any[] = [{ id: 1 }, { id: 2 }];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [PloySelectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PloySelectionComponent);
    component = fixture.componentInstance;
    component.card = testCard();
    component.ploys = items;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit the selected item', () => {
    const emitted: unknown[] = [];
    component.ployEmitter.subscribe((v: unknown) => emitted.push(v));
    component.weaponForm.get('wPloy')?.setValue(items[1]);
    expect(emitted).toEqual([items[1]]);
  });

  it('should clear the selection when the list changes', () => {
    component.weaponForm.get('wPloy')?.setValue(items[0]);
    component.ngOnChanges({
      ploys: { previousValue: items, currentValue: [], firstChange: false, isFirstChange: () => false },
    });
    expect(component.weaponForm.get('wPloy')?.value).toBeNull();
  });
});
