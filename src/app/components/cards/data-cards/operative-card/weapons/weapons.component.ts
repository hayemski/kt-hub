import { Component, Input } from '@angular/core';
import { Card } from '../../../card';

@Component({
  selector: 'app-weapons',
  templateUrl: './weapons.component.html',
  styleUrls: ['./weapons.component.css'],
})
export class WeaponsComponent {
  @Input() card!: Card;
}
