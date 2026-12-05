import { Injectable } from '@angular/core';
import { Card } from '../components/cards/card';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CardsService {
  card: Card = {
    name: '',
    movement: '0',
    APL: 0,
    GA: 0,
    DF: 0,
    save: 0,
    wounds: 0,
    weapons: undefined,
    abilitiesFull: 'full',
    abilities: undefined,
    uniqueActions: undefined,
    width: 630,
    height: 880,
    svgBckg: 'kill-team',
  };

  weaponForm = new FormGroup({
    wFaction: new FormControl(null, Validators.required),
    wKillTeam: new FormControl({ value: '', disabled: true }),
    wOperative: new FormControl('', Validators.required),
    wPloy: new FormControl('', Validators.required),
    wCardType: new FormControl({ value: '', disabled: true }),
    wFactionBgd: new FormControl({ value: 'kill-team', disabled: true }),
  });

  card$ = new BehaviorSubject<Card>(this.card);
  weaponForm$ = new BehaviorSubject<FormGroup>(this.weaponForm);

  updateCard(selectedCard: Partial<Card>) {
    this.card = {
      ...this.card,
      ...selectedCard,
    };
    this.card$.next(this.card);
  }

  /** Clears operative/ploy/equipment/tacops data while keeping layout settings. */
  resetCardContent() {
    this.card = {
      name: '',
      movement: '0',
      APL: 0,
      GA: 0,
      DF: 0,
      save: 0,
      wounds: 0,
      abilitiesFull: this.card.abilitiesFull,
      width: this.card.width,
      height: this.card.height,
      svgBckg: this.card.svgBckg,
    };
    this.card$.next(this.card);
  }

  updateBckg(value: string) {
    this.card.svgBckg = value;
    this.card$.next(this.card);
  }
}
