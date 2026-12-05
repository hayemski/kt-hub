import { Component, Input, ViewEncapsulation } from '@angular/core';
import { Card } from '../../card';

@Component({
  selector: 'app-tacops-card',
  templateUrl: './tacops-card.component.html',
  styleUrls: ['./tacops-card.component.css'],
  encapsulation: ViewEncapsulation.None,
})
export class TacopsCardComponent {
  @Input() card!: Card;
  @Input() backgroundColor!: string;
  @Input() fontColor!: string;
}
