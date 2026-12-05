import { Component, Input } from '@angular/core';
import { Card } from '../../card';

@Component({
  selector: 'app-ploy-card',
  templateUrl: './ploy-card.component.html',
  styleUrls: ['./ploy-card.component.scss'],
})
export class PloyCardComponent {
  @Input() card!: Card;
  @Input() backgroundColor!: string;
  @Input() fontColor!: string;
}
