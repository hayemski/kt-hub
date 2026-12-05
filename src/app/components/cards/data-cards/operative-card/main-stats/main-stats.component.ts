import { Component, Input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Card } from '../../../card';
import { CardsService } from 'src/app/services/cards.service';

@Component({
  selector: 'app-main-stats',
  templateUrl: './main-stats.component.html',
  styleUrls: ['./main-stats.component.scss'],
})
export class MainStatsComponent {
  card!: Card;
  @Input() backgroundColor!: string;
  @Input() fontColor!: string;

  constructor(cardsService: CardsService) {
    cardsService.card$
      .pipe(takeUntilDestroyed())
      .subscribe((value) => (this.card = value));
  }
}
