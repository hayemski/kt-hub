import { Component, Input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Card } from '../../../card';
import { CardsService } from 'src/app/services/cards.service';

/** Operative card, first page: header, stat band and weapons table. */
@Component({
  selector: 'app-main-stats',
  templateUrl: './main-stats.component.html',
  styleUrls: ['./main-stats.component.scss'],
})
export class MainStatsComponent {
  card!: Card;
  @Input() backgroundColor = '#c54c21';
  @Input() fontColor = '#ffffff';
  @Input() teamName = '';
  @Input() pageLabel = 'Operative';

  constructor(cardsService: CardsService) {
    cardsService.card$
      .pipe(takeUntilDestroyed())
      .subscribe((value) => (this.card = value));
  }
}
