import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SymbolReplace } from 'src/app/utils/pipes/symbolReplace';
import { TEST_IMPORTS, testCard } from 'src/app/testing/test-helpers';
import { PloyCardComponent } from './ploy-card.component';

describe('PloyCardComponent', () => {
  let component: PloyCardComponent;
  let fixture: ComponentFixture<PloyCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [PloyCardComponent, SymbolReplace],
    }).compileComponents();

    fixture = TestBed.createComponent(PloyCardComponent);
    component = fixture.componentInstance;
    component.card = testCard();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show placeholders instead of undefined when no ploy is selected', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Ploy Name');
    expect(text).not.toContain('undefined');
    expect(text).not.toContain('CP)');
  });

  it('should hide the background image when no faction background is chosen', () => {
    component.card = testCard({ svgBckg: '' });
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('img')).toBeNull();
  });
});
