import { TestBed } from '@angular/core/testing';

import { CardsService } from './cards.service';

describe('CardsService', () => {
  let service: CardsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CardsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should merge partial updates and emit them', () => {
    const seen: string[] = [];
    service.card$.subscribe((c) => seen.push(c.name));
    service.updateCard({ name: 'Veteran' });
    expect(service.card.name).toBe('Veteran');
    expect(service.card.width).toBe(630);
    expect(seen).toEqual(['', 'Veteran']);
  });

  it('should reset content while keeping layout settings', () => {
    service.updateCard({ name: 'X', width: 400, abilitiesFull: 'nameOnly', svgBckg: '' });
    service.resetCardContent();
    expect(service.card).toEqual(
      expect.objectContaining({ name: '', width: 400, abilitiesFull: 'nameOnly', svgBckg: '' })
    );
  });
});
