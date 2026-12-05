import { Component, Input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Card } from '../../../card';
import { CardsService } from 'src/app/services/cards.service';

@Component({
  selector: 'app-abilities-notes',
  templateUrl: './abilities-notes.component.html',
  styleUrls: ['./abilities-notes.component.scss'],
})
export class AbilitiesNotesComponent {
  card!: Card;
  @Input() dual = false;

  constructor(cardsService: CardsService) {
    cardsService.card$
      .pipe(takeUntilDestroyed())
      .subscribe((value) => (this.card = value));
  }
}
