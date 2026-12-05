import { Component, Input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Card } from '../../../card';
import { CardsService } from 'src/app/services/cards.service';

/** Operative abilities and unique actions; in Dual layout it renders a whole second card. */
@Component({
  selector: 'app-abilities-notes',
  templateUrl: './abilities-notes.component.html',
  styleUrls: ['./abilities-notes.component.scss'],
})
export class AbilitiesNotesComponent {
  card!: Card;
  @Input() dual = false;
  @Input() backgroundColor = '#c54c21';
  @Input() fontColor = '#ffffff';

  constructor(cardsService: CardsService) {
    cardsService.card$
      .pipe(takeUntilDestroyed())
      .subscribe((value) => (this.card = value));
  }

  get abilityNames(): string {
    return (this.card.abilities ?? []).map((a) => a.title).join(', ');
  }
}
