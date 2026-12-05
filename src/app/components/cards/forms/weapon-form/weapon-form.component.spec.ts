import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TEST_IMPORTS } from 'src/app/testing/test-helpers';
import { WeaponFormComponent } from './weapon-form.component';

describe('WeaponFormComponent', () => {
  let component: WeaponFormComponent;
  let fixture: ComponentFixture<WeaponFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [WeaponFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WeaponFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should default the weapon type to a value present in the options', () => {
    const types = component.wTypes.map((t) => t.type);
    expect(types).toContain(component.weaponForm.value.wType);
  });
});
