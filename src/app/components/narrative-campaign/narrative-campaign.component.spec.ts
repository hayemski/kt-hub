import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { NarrativeCampaignComponent } from './narrative-campaign.component';

describe('NarrativeCampaignComponent', () => {
  let component: NarrativeCampaignComponent;
  let fixture: ComponentFixture<NarrativeCampaignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [NarrativeCampaignComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NarrativeCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render without ngModel errors', () => {
    expect(component).toBeTruthy();
    const rows = (fixture.nativeElement as HTMLElement).querySelectorAll('tbody tr');
    expect(rows.length).toBe(3 + 21);
  });

  it('should bind the header fields', async () => {
    const input = (fixture.nativeElement as HTMLElement).querySelector(
      '#playerName'
    ) as HTMLInputElement;
    input.value = 'Alice';
    input.dispatchEvent(new Event('input'));
    expect(component.playerName).toBe('Alice');
  });
});
