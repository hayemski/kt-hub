import { ScreenType } from './../models/screen-type';
import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export function getScreenType(width: number): ScreenType {
  if (width <= 480) {
    return ScreenType.mobile;
  } else if (width <= 768) {
    return ScreenType.tablet;
  } else if (width <= 1024) {
    return ScreenType.smallDesktop;
  }
  return ScreenType.largeDesktop;
}

@Injectable({
  providedIn: 'root',
})
export class CssUtilsService implements OnDestroy {
  screenType: ScreenType = getScreenType(window.innerWidth);
  ScreenType$ = new BehaviorSubject<ScreenType>(this.screenType);

  private resizeTimeout?: number;
  private readonly resizeHandler = () => this.onWindowResize();

  constructor() {
    window.addEventListener('resize', this.resizeHandler);
  }

  ngOnDestroy() {
    window.removeEventListener('resize', this.resizeHandler);
    window.clearTimeout(this.resizeTimeout);
  }

  setScreenType(screenType: ScreenType) {
    if (screenType !== undefined && screenType !== this.ScreenType$.value) {
      this.ScreenType$.next(screenType);
    }
  }

  onWindowResize() {
    window.clearTimeout(this.resizeTimeout);

    this.resizeTimeout = window.setTimeout(() => {
      this.screenType = getScreenType(window.innerWidth);
      this.setScreenType(this.screenType);
    }, 100);
  }
}
