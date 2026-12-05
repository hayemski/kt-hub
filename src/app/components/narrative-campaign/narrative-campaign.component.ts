import { Component } from '@angular/core';

export interface SpecOpsLogEntry {
  name: string;
  current: string;
  total: string;
}

export interface CampaignOperative {
  name: string;
  class: string;
  loadout: string;
  bh: string;
  rank: string;
  xp: string;
}

@Component({
  selector: 'app-narrative-campaign',
  templateUrl: './narrative-campaign.component.html',
  styleUrls: ['./narrative-campaign.component.css'],
})
export class NarrativeCampaignComponent {
  killTeamName = '';
  playerName = '';
  factionKeyword = '';
  baseOfOperation = '';
  quirks = '';
  specOpsLog: SpecOpsLogEntry[] = Array.from({ length: 3 }, () => ({
    name: '',
    current: '',
    total: '',
  }));
  reqPoints = '';
  assetCap = '';
  strategicAssets: string[] = Array.from({ length: 5 }, () => '');
  stash = '';
  notes = '';
  submitted = false;
  operatives: CampaignOperative[] = Array.from({ length: 21 }, () => ({
    name: '',
    class: '',
    loadout: '',
    bh: '',
    rank: '',
    xp: '',
  }));

  trackByIndex(index: number): number {
    return index;
  }

  submit() {
    this.submitted = true;
  }
}
