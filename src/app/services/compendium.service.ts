import { Injectable } from '@angular/core';
import { Observable, from, shareReplay } from 'rxjs';

/**
 * Loads the Kill Team game data (factions, kill teams, operatives, ploys...).
 *
 * The data is several megabytes, so it is not part of the main bundle: the dynamic import puts
 * it in its own chunk, which is fetched the first time it is needed and then cached by the
 * browser (the file name carries a content hash).
 */
@Injectable({ providedIn: 'root' })
export class CompendiumService {
  private factions$?: Observable<any[]>;

  factions(): Observable<any[]> {
    this.factions$ ??= from(
      import('../data/compendium.json').then((m: any) => (m.default ?? m) as any[])
    ).pipe(shareReplay(1));
    return this.factions$;
  }
}
