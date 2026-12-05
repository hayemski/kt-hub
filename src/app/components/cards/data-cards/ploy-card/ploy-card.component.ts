import { Component, Input } from '@angular/core';
import { Card } from '../../card';

@Component({
  selector: 'app-ploy-card',
  templateUrl: './ploy-card.component.html',
  styleUrls: ['./ploy-card.component.scss'],
})
export class PloyCardComponent {
  @Input() card!: Card;
  @Input() backgroundColor = '#c54c21';
  @Input() fontColor = '#ffffff';
  @Input() teamName = '';

  get typeLabel(): string {
    if (!this.card.ploy) {
      return 'Ploy';
    }
    return this.card.ploy.ploytype === 'T' ? 'Tactical ploy' : 'Strategic ploy';
  }
}
