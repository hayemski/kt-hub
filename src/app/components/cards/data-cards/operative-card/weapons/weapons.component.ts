import { Component, Input } from '@angular/core';
import { Card, Weapon } from '../../../card';

@Component({
  selector: 'app-weapons',
  templateUrl: './weapons.component.html',
  styleUrls: ['./weapons.component.css'],
})
export class WeaponsComponent {
  @Input() card!: Card;

  iconFor(weapon: Weapon): string {
    return weapon.weptype === 'M' ? '/assets/pics/weptypeM.png' : '/assets/pics/weptypeR.png';
  }
}
