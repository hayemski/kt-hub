import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SymbolReplace } from 'src/app/utils/pipes/symbolReplace';
import { TEST_IMPORTS, testCard } from 'src/app/testing/test-helpers';
import { TacopsCardComponent } from './tacops-card.component';

describe('TacopsCardComponent', () => {
  let component: TacopsCardComponent;
  let fixture: ComponentFixture<TacopsCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [TacopsCardComponent, SymbolReplace],
    }).compileComponents();

    fixture = TestBed.createComponent(TacopsCardComponent);
    component = fixture.componentInstance;
    component.card = testCard();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
