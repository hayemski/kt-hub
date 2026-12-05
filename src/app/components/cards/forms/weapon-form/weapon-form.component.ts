import { Component, Input } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { WeaponType, WEAPON_TYPES } from './weapon-form';
import { Card } from '../../card';

@Component({
  selector: 'app-weapon-form',
  templateUrl: './weapon-form.component.html',
  styleUrls: ['./weapon-form.component.scss'],
})
export class WeaponFormComponent {
  @Input() card!: Card;

  wTypes: WeaponType[] = WEAPON_TYPES;

  weaponForm = new FormGroup({
    wType: new FormControl('melee'),
    wName: new FormControl('Power Weapon (Lethal 5+)'),
    wAtt: new FormControl(4),
    wBs: new FormControl(3),
    wDmg: new FormControl('4/6'),
  });
}
