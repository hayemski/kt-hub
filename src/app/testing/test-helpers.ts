import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ColorPickerModule } from 'ngx-color-picker';
import { MaterialModule } from '../material/material.module';
import { Card } from '../components/cards/card';

export const TEST_IMPORTS = [
  MaterialModule,
  FormsModule,
  ReactiveFormsModule,
  NoopAnimationsModule,
  ColorPickerModule,
];

export function testCard(overrides: Partial<Card> = {}): Card {
  return {
    name: '',
    movement: '0',
    APL: 0,
    GA: 0,
    DF: 0,
    save: 0,
    wounds: 0,
    abilitiesFull: 'full',
    width: 630,
    height: 880,
    svgBckg: 'kill-team',
    ...overrides,
  };
}
