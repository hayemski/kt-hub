import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SymbolReplace } from 'src/app/utils/pipes/symbolReplace';
import { TEST_IMPORTS } from 'src/app/testing/test-helpers';
import { AbilitiesNotesComponent } from './abilities-notes.component';

describe('AbilitiesNotesComponent', () => {
  let component: AbilitiesNotesComponent;
  let fixture: ComponentFixture<AbilitiesNotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [AbilitiesNotesComponent, SymbolReplace],
    }).compileComponents();

    fixture = TestBed.createComponent(AbilitiesNotesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
