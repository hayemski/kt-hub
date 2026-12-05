import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TEST_IMPORTS, testCard } from 'src/app/testing/test-helpers';
import { TacopsSelectionComponent } from './tacops-selection.component';

describe('TacopsSelectionComponent', () => {
  let component: TacopsSelectionComponent;
  let fixture: ComponentFixture<TacopsSelectionComponent>;
  const items: any[] = [{ id: 1 }, { id: 2 }];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [TacopsSelectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TacopsSelectionComponent);
    component = fixture.componentInstance;
    component.card = testCard();
    component.tacops = items;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit the selected item', () => {
    const emitted: unknown[] = [];
    component.tacopsEmitter.subscribe((v: unknown) => emitted.push(v));
    component.weaponForm.get('wTacops')?.setValue(items[1]);
    expect(emitted).toEqual([items[1]]);
  });

  it('should clear the selection when the list changes', () => {
    component.weaponForm.get('wTacops')?.setValue(items[0]);
    component.ngOnChanges({
      tacops: { previousValue: items, currentValue: [], firstChange: false, isFirstChange: () => false },
    });
    expect(component.weaponForm.get('wTacops')?.value).toBeNull();
  });

  it('should not write the tac op into card.equipment', () => {
    component.weaponForm.get('wTacops')?.setValue(items[0]);
    expect(component.card.equipment).toBeUndefined();
  });
});
