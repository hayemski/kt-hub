import { Component, DestroyRef, Input, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup } from '@angular/forms';

import { CardsService } from 'src/app/services/cards.service';

/** Strips symbol tokens such as "[CIRCLE]" from a movement value ("3[CIRCLE]" -> "3", "-" -> "-"). */
export function parseMovement(m: string | undefined | null): string {
  return (m ?? '').replace(/\[[A-Z]+\]/g, '').trim();
}

interface FireteamView {
  fireteamname: string;
  source: any;
  ops: any[];
}

@Component({
  selector: 'app-operative-selection',
  templateUrl: './operative-selection.component.html',
  styleUrls: ['./operative-selection.component.scss'],
})
export class OperativeSelectionComponent implements OnInit {
  @Input() weaponForm!: FormGroup;
  @Input() fireteams: any[] = [];

  filter = '';
  private open = new Set<string>();
  private destroyRef = inject(DestroyRef);

  constructor(private cardsService: CardsService) {}

  get abilitiesFull(): string {
    return this.cardsService.card.abilitiesFull;
  }

  get selected(): any {
    return this.weaponForm?.get('wOperative')?.value;
  }

  get visibleFireteams(): FireteamView[] {
    const q = this.filter.trim().toLowerCase();
    return (this.fireteams ?? [])
      .map((ft) => ({
        fireteamname: ft.fireteamname,
        source: ft,
        ops: (ft.operatives ?? []).filter(
          (op: any) => !q || (op.opname ?? '').toLowerCase().includes(q)
        ),
      }))
      .filter((ft) => ft.ops.length > 0);
  }

  ngOnInit(): void {
    // Open the fireteam holding the current operative, else the first one.
    const current = this.selected;
    const home = this.fireteams.find((ft) => (ft.operatives ?? []).includes(current));
    const first = home ?? this.fireteams[0];
    if (first) {
      this.open.add(first.fireteamname);
    }

    this.weaponForm
      .get('wOperative')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        if (!value) {
          return;
        }

        this.cardsService.updateCard({
          APL: value.APL,
          DF: value.DF,
          GA: value.GA,
          movement: parseMovement(value.M),
          name: value.opname,
          save: value.SV,
          wounds: value.W,
          abilities: value.abilities,
          uniqueActions: value.uniqueactions,
          weapons: value.weapons,
        });
      });
  }

  isOpen(ft: FireteamView): boolean {
    return this.open.has(ft.fireteamname);
  }

  setOpen(ft: FireteamView, open: boolean) {
    if (this.filter) {
      return;
    }
    if (open) {
      this.open.add(ft.fireteamname);
    } else {
      this.open.delete(ft.fireteamname);
    }
  }

  isLeader(op: any): boolean {
    return /\bLEADER\b/.test(op?.keywords ?? '');
  }

  select(op: any) {
    this.weaponForm.get('wOperative')?.setValue(op);
  }

  trackByName(_: number, ft: FireteamView): string {
    return ft.fireteamname;
  }

  changeAbility(event: { value: string }) {
    this.cardsService.updateCard({ abilitiesFull: event.value });
  }
}
