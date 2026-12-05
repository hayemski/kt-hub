import { Component, Input } from '@angular/core';
import { Card } from '../../card';
import { archetypeColor, archetypeLabel } from '../../cards-config';

@Component({
  selector: 'app-tacops-card',
  templateUrl: './tacops-card.component.html',
  styleUrls: ['./tacops-card.component.css'],
})
export class TacopsCardComponent {
  @Input() card!: Card;
  @Input() backgroundColor = '#1e2023';
  @Input() fontColor = '#ffffff';
  @Input() teamName = '';

  get archetype(): string {
    return archetypeLabel(this.card.tacops?.archetype);
  }

  get bandColor(): string {
    return archetypeColor(this.card.tacops?.archetype);
  }
}
