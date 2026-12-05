import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TEST_IMPORTS, testCard } from 'src/app/testing/test-helpers';
import { MainStatsFormComponent } from './main-stats-form.component';

describe('MainStatsFormComponent', () => {
  let component: MainStatsFormComponent;
  let fixture: ComponentFixture<MainStatsFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      declarations: [MainStatsFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MainStatsFormComponent);
    component = fixture.componentInstance;
    component.card = testCard();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
