import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { CompendiumService } from './compendium.service';
import { afterFirstPaint } from '../components/cards/cards.component';

describe('CompendiumService', () => {
  it('loads the factions once and shares them', async () => {
    const service = TestBed.inject(CompendiumService);
    const first = await firstValueFrom(service.factions());
    const second = await firstValueFrom(service.factions());

    expect(first.length).toBeGreaterThan(0);
    expect(first[0].factionname).toBeTruthy();
    expect(second).toBe(first);
  });
});

describe('afterFirstPaint', () => {
  it('runs once, even without paint timing support', async () => {
    const fn = jest.fn();
    afterFirstPaint(fn, 10);
    await new Promise((r) => setTimeout(r, 30));
    expect(fn).toHaveBeenCalledTimes(1);
  });
});
