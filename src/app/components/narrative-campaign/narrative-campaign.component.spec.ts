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

    localStorage.clear();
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

describe('NarrativeCampaignComponent storage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [NarrativeCampaignComponent],
    }).compileComponents();
  });

  it('should restore a saved sheet', () => {
    const first = TestBed.createComponent(NarrativeCampaignComponent).componentInstance;
    first.ngOnInit();
    first.killTeamName = 'The Ninth Door';
    first.operatives[2].name = 'Ostrin';
    first.step('reqPoints', 3);

    const second = TestBed.createComponent(NarrativeCampaignComponent).componentInstance;
    second.ngOnInit();

    expect(second.killTeamName).toBe('The Ninth Door');
    expect(second.operatives[2].name).toBe('Ostrin');
    expect(second.operatives.length).toBe(21);
    expect(second.reqPoints).toBe(3);
  });

  it('should not let resources go below zero', () => {
    const c = TestBed.createComponent(NarrativeCampaignComponent).componentInstance;
    c.step('assetCap', -1);
    expect(c.assetCap).toBe(0);
  });

  it('should keep one blank operative row visible on phones', () => {
    const c = TestBed.createComponent(NarrativeCampaignComponent).componentInstance;
    c.operatives[0].name = 'Varrow';
    expect(c.firstBlankIndex).toBe(1);
    expect(c.filledOperatives).toBe(1);
  });
});
