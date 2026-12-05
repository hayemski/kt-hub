import { TestBed } from '@angular/core/testing';

import { CssUtilsService, getScreenType } from './css-utils.service';
import { ScreenType } from '../models/screen-type';

describe('CssUtilsService', () => {
  let service: CssUtilsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CssUtilsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should classify widths', () => {
    expect(getScreenType(400)).toBe(ScreenType.mobile);
    expect(getScreenType(700)).toBe(ScreenType.tablet);
    expect(getScreenType(1000)).toBe(ScreenType.smallDesktop);
    expect(getScreenType(1400)).toBe(ScreenType.largeDesktop);
  });

  it('should emit the mobile screen type (enum value 0)', () => {
    service.setScreenType(ScreenType.tablet);
    const seen: ScreenType[] = [];
    service.ScreenType$.subscribe((v) => seen.push(v));
    service.setScreenType(ScreenType.mobile);
    expect(seen).toEqual([ScreenType.tablet, ScreenType.mobile]);
  });

  it('should give late subscribers the current value', () => {
    let value: ScreenType | undefined;
    service.ScreenType$.subscribe((v) => (value = v));
    expect(value).toBeDefined();
  });
});
