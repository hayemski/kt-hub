import { Component, DestroyRef, Input, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup } from '@angular/forms';

import { Card } from '../../card';
import { CardsService } from 'src/app/services/cards.service';

/** Strips symbol tokens such as "[CIRCLE]" from a movement value ("3[CIRCLE]" -> "3", "-" -> "-"). */
export function parseMovement(m: string | undefined | null): string {
  return (m ?? '').replace(/\[[A-Z]+\]/g, '').trim();
}

@Component({
  selector: 'app-operative-selection',
  templateUrl: './operative-selection.component.html',
  styleUrls: ['./operative-selection.component.scss'],
})
export class OperativeSelectionComponent implements OnInit {
  @Input() weaponForm!: FormGroup;
  @Input() fireteams: any[] = [];

  private destroyRef = inject(DestroyRef);

  constructor(private cardsService: CardsService) {}

  get abilitiesFull(): string {
    return this.cardsService.card.abilitiesFull;
  }

  ngOnInit(): void {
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

  changeAbility(event: any) {
    this.cardsService.updateCard({ abilitiesFull: event.value });
  }
}
