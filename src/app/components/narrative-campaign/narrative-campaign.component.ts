import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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

interface CampaignSheet {
  killTeamName: string;
  playerName: string;
  factionKeyword: string;
  baseOfOperation: string;
  quirks: string;
  specOpsLog: SpecOpsLogEntry[];
  reqPoints: number;
  assetCap: number;
  strategicAssets: string[];
  stash: string;
  notes: string;
  operatives: CampaignOperative[];
}

export const CAMPAIGN_STORAGE_KEY = 'kt-hub.campaign.v1';
const OPERATIVE_ROWS = 21;

const blankOperative = (): CampaignOperative => ({
  name: '',
  class: '',
  loadout: '',
  bh: '',
  rank: '',
  xp: '',
});

@Component({
  selector: 'app-narrative-campaign',
  standalone: true,
  // Standalone so the route can load it lazily, outside the main bundle.
  imports: [CommonModule, FormsModule],
  templateUrl: './narrative-campaign.component.html',
  styleUrls: ['./narrative-campaign.component.css'],
})
export class NarrativeCampaignComponent implements OnInit {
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
  reqPoints = 0;
  assetCap = 0;
  strategicAssets: string[] = Array.from({ length: 5 }, () => '');
  stash = '';
  notes = '';
  operatives: CampaignOperative[] = Array.from({ length: OPERATIVE_ROWS }, blankOperative);

  /** On phones, show every row instead of only filled ones plus one blank. */
  showAllRows = false;
  savedAt: Date | null = null;

  ngOnInit() {
    this.load();
  }

  get filledOperatives(): number {
    return this.operatives.filter((op) => !this.isBlank(op)).length;
  }

  get filledAssets(): number {
    return this.strategicAssets.filter((a) => a.trim()).length;
  }

  /** Index of the first empty operative row; it stays visible on phones so there is always one to fill. */
  get firstBlankIndex(): number {
    return this.operatives.findIndex((op) => this.isBlank(op));
  }

  isBlank(op: CampaignOperative): boolean {
    return !Object.values(op).some((v) => `${v ?? ''}`.trim());
  }

  trackByIndex(index: number): number {
    return index;
  }

  step(field: 'reqPoints' | 'assetCap', delta: number) {
    this[field] = Math.max(0, (Number(this[field]) || 0) + delta);
    this.save();
  }

  print() {
    window.print();
  }

  clear() {
    if (!window.confirm('Clear the whole roster sheet? This cannot be undone.')) {
      return;
    }
    this.apply(this.emptySheet());
    this.save();
  }

  save() {
    try {
      localStorage.setItem(CAMPAIGN_STORAGE_KEY, JSON.stringify(this.snapshot()));
      this.savedAt = new Date();
    } catch {
      // Storage can be unavailable (private mode); the sheet still works for this visit.
    }
  }

  private load() {
    try {
      const raw = localStorage.getItem(CAMPAIGN_STORAGE_KEY);
      if (raw) {
        this.apply({ ...this.emptySheet(), ...JSON.parse(raw) });
      }
    } catch {
      // Ignore unreadable saved data.
    }
  }

  private snapshot(): CampaignSheet {
    return {
      killTeamName: this.killTeamName,
      playerName: this.playerName,
      factionKeyword: this.factionKeyword,
      baseOfOperation: this.baseOfOperation,
      quirks: this.quirks,
      specOpsLog: this.specOpsLog,
      reqPoints: this.reqPoints,
      assetCap: this.assetCap,
      strategicAssets: this.strategicAssets,
      stash: this.stash,
      notes: this.notes,
      operatives: this.operatives,
    };
  }

  private emptySheet(): CampaignSheet {
    return {
      killTeamName: '',
      playerName: '',
      factionKeyword: '',
      baseOfOperation: '',
      quirks: '',
      specOpsLog: Array.from({ length: 3 }, () => ({ name: '', current: '', total: '' })),
      reqPoints: 0,
      assetCap: 0,
      strategicAssets: Array.from({ length: 5 }, () => ''),
      stash: '',
      notes: '',
      operatives: Array.from({ length: OPERATIVE_ROWS }, blankOperative),
    };
  }

  private apply(sheet: CampaignSheet) {
    const pad = <T>(list: T[] | undefined, length: number, make: () => T): T[] =>
      Array.from({ length }, (_, i) => ({ ...make(), ...(list?.[i] ?? {}) } as T));

    this.killTeamName = sheet.killTeamName ?? '';
    this.playerName = sheet.playerName ?? '';
    this.factionKeyword = sheet.factionKeyword ?? '';
    this.baseOfOperation = sheet.baseOfOperation ?? '';
    this.quirks = sheet.quirks ?? '';
    this.specOpsLog = pad(sheet.specOpsLog, 3, () => ({ name: '', current: '', total: '' }));
    this.reqPoints = Number(sheet.reqPoints) || 0;
    this.assetCap = Number(sheet.assetCap) || 0;
    this.strategicAssets = Array.from({ length: 5 }, (_, i) => sheet.strategicAssets?.[i] ?? '');
    this.stash = sheet.stash ?? '';
    this.notes = sheet.notes ?? '';
    this.operatives = pad(sheet.operatives, OPERATIVE_ROWS, blankOperative);
  }
}
