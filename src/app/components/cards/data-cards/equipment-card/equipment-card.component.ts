import { Component, Input } from '@angular/core';
import { Card } from '../../card';

@Component({
  selector: 'app-equipment-card',
  templateUrl: './equipment-card.component.html',
  styleUrls: ['./equipment-card.component.css'],
})
export class EquipmentCardComponent {
  @Input() card!: Card;
  @Input() backgroundColor!: string;
  @Input() fontColor!: string;
}
