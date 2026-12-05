import {
  AfterViewChecked,
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  NgZone,
  OnInit,
  ViewChild,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Card, Ploy } from './card';
import { FormGroup } from '@angular/forms';
import { CompendiumService } from 'src/app/services/compendium.service';
import { CardsService } from 'src/app/services/cards.service';
import {
  CardType,
  HEADER_SWATCHES,
  TEXT_SWATCHES,
  backgroundImages,
} from './cards-config';
import { CssUtilsService } from 'src/app/services/css-utils.service';
import { ScreenType } from 'src/app/models/screen-type';
import { fitCardText, overflows } from './card-fit';

/** Removes characters that are invalid in file names. */
export function toFileName(
  name: string | undefined,
  fallback = 'card'
): string {
  const cleaned = (name ?? '').replace(/[\\/:*?"<>|]+/g, '').trim();
  return (cleaned || fallback) + '.png';
}

/**
 * Runs `fn` once the page has shown its first content (the browser's first-contentful-paint
 * entry), or after `maxWaitMs` if that never comes, e.g. in a tab opened in the background.
 */
export function afterFirstPaint(fn: () => void, maxWaitMs = 2500): void {
  let done = false;
  const run = () => {
    if (!done) {
      done = true;
      setTimeout(fn);
    }
  };
  const painted = () =>
    typeof performance !== 'undefined' &&
    typeof performance.getEntriesByName === 'function' &&
    performance.getEntriesByName('first-contentful-paint').length > 0;

  if (
    painted() ||
    typeof PerformanceObserver === 'undefined' ||
    !PerformanceObserver.supportedEntryTypes?.includes('paint')
  ) {
    run();
    return;
  }
  const observer = new PerformanceObserver(() => {
    if (painted()) {
      observer.disconnect();
      run();
    }
  });
  observer.observe({ type: 'paint', buffered: true });
  setTimeout(() => {
    observer.disconnect();
    run();
  }, maxWaitMs);
}

/** Gap between the two cards of the Dual layout, in card pixels. */
export const DUAL_GAP = 30;

/** How many emblems show before "All emblems" is pressed. */
const EMBLEMS_COLLAPSED = 11;

@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.scss'],
})
export class CardsComponent implements OnInit, AfterViewInit, AfterViewChecked {
  @ViewChild('exportRoot', { static: false })
  exportRoot?: ElementRef<HTMLElement>;
  @ViewChild('previewPane', { static: false })
  previewPane?: ElementRef<HTMLElement>;

  private destroyRef = inject(DestroyRef);
  private zone = inject(NgZone);
  private compendium = inject(CompendiumService);

  readonly ScreenType = ScreenType;
  readonly cardTypes: { value: CardType; label: string }[] = [
    { value: 'operative', label: 'Operative' },
    { value: 'ploy', label: 'Ploy' },
    { value: 'equipment', label: 'Equip.' },
    { value: 'tacops', label: 'Tac Op' },
  ];
  readonly headerSwatches = HEADER_SWATCHES;
  readonly textSwatches = TEXT_SWATCHES;
  readonly backgroundImages = backgroundImages;

  dual = false;
  allData: any[] = [];
  /** True until the game data has loaded. */
  loadingData = true;
  cardType: CardType | '' = '';
  fireteams: any[] = [];
  operatives: any[] = [];

  backgroundColor = '#c54c21';
  fontColor = '#ffffff';

  selectionForm!: FormGroup;

  card!: Card;
  ploys: Ploy[] = [];
  equipment: any[] = [];
  tacops: any[] = [];

  screenType!: ScreenType;

  showAllEmblems = false;
  /** Set when a kill team without Tac Ops replaced one that had the Tac Op type selected. */
  tacopsReset = false;
  /** Manual zoom; null means "fit to the preview pane". */
  zoom: number | null = null;
  contentOverflows = false;
  /** Smallest text scale applied by the operative auto-fit (1 = full size). */
  textFit = 1;
  exporting = false;

  private paneWidth = 0;
  /** Text and size each card was last fitted at, so the fit only reruns when they change. */
  private fitKeys = new WeakMap<HTMLElement, string>();
  private cardFits = new WeakMap<HTMLElement, number>();
  private measureScheduled = false;
  private resizeObserver?: ResizeObserver;

  constructor(
    private cardsService: CardsService,
    private cssUtilsService: CssUtilsService
  ) {}

  ngOnInit() {
    // The game data is large: start fetching it only once the page has shown content, so it never
    // competes with the first render for bandwidth.
    let destroyed = false;
    this.destroyRef.onDestroy(() => (destroyed = true));
    afterFirstPaint(() => {
      if (destroyed) {
        return;
      }
      this.compendium
        .factions()
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((factions) => {
          this.allData = factions;
          this.loadingData = false;
        });
    });

    this.cssUtilsService.ScreenType$.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((data) => (this.screenType = data));

    this.cardsService.card$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data) => (this.card = data));

    this.cardsService.weaponForm$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data) => (this.selectionForm = data));

    // Restore state when returning to this route with selections already made.
    this.applyKillTeam(this.selectionForm.get('wKillTeam')?.value);
    this.cardType = this.selectionForm.get('wCardType')?.value || '';

    this.selectionForm
      .get('wFaction')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        const killTeam = this.selectionForm.get('wKillTeam');
        killTeam?.enable({ emitEvent: false });
        killTeam?.setValue('');
      });

    this.selectionForm
      .get('wKillTeam')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        this.selectionForm.get('wOperative')?.setValue('');
        this.selectionForm.get('wPloy')?.setValue('');
        this.cardsService.resetCardContent();
        this.applyKillTeam(value);

        this.tacopsReset = false;
        if (this.cardType === 'tacops' && value && !this.tacops.length) {
          this.setCardType('operative');
          this.tacopsReset = true;
        }
      });
  }

  ngAfterViewInit() {
    this.refitWhenFontsLoad();
    const pane = this.previewPane?.nativeElement;
    if (!pane) {
      return;
    }
    this.paneWidth = pane.clientWidth;
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver((entries) => {
        const width = entries[0]?.contentRect.width ?? 0;
        if (Math.abs(width - this.paneWidth) > 1) {
          this.zone.run(() => (this.paneWidth = width));
        }
      });
      this.resizeObserver.observe(pane);
      this.destroyRef.onDestroy(() => this.resizeObserver?.disconnect());
    }
  }

  ngAfterViewChecked() {
    // Measure after the pass has finished: the animations renderer removes elements only once
    // change detection ends, so the DOM is not final yet. Runs outside Angular so it never loops.
    if (this.measureScheduled) {
      return;
    }
    this.measureScheduled = true;
    this.zone.runOutsideAngular(() =>
      setTimeout(() => {
        this.measureScheduled = false;
        this.measureCards();
      })
    );
  }

  /** Fits operative text, then flags any card that still overflows. */
  private measureCards() {
    const root = this.exportRoot?.nativeElement;
    const cards = root
      ? Array.from(root.querySelectorAll<HTMLElement>('.kt-card'))
      : [];
    const fits = cards
      .filter((el) => el.classList.contains('kt-card--autofit'))
      .map((el) => this.autoFit(el));
    const fit = fits.length ? Math.min(...fits) : 1;
    const overflowing = cards.some(overflows);
    if (overflowing !== this.contentOverflows || fit !== this.textFit) {
      this.zone.run(() => {
        this.contentOverflows = overflowing;
        this.textFit = fit;
      });
    }
  }

  /** Shrinks an operative card's rules text to fit, rerunning only when its content or size changed. */
  private autoFit(card: HTMLElement): number {
    const key = `${card.clientWidth}x${card.clientHeight}:${card.textContent}`;
    const last = this.cardFits.get(card);
    if (last !== undefined && this.fitKeys.get(card) === key) {
      return last;
    }
    const fit = fitCardText(card);
    this.fitKeys.set(card, key);
    this.cardFits.set(card, fit);
    return fit;
  }

  /** Web fonts change text metrics: fit again once they have loaded (the promise runs in the
   *  Angular zone, so its completion triggers a change detection pass and ngAfterViewChecked). */
  private refitWhenFontsLoad() {
    document.fonts?.ready.then(() => (this.fitKeys = new WeakMap()));
  }

  @HostListener('window:resize')
  onResize() {
    this.paneWidth =
      this.previewPane?.nativeElement.clientWidth ?? this.paneWidth;
  }

  private applyKillTeam(value: any) {
    if (!value) {
      this.fireteams = [];
      this.operatives = [];
      this.ploys = [];
      this.equipment = [];
      this.tacops = [];
      return;
    }

    this.selectionForm.get('wCardType')?.enable({ emitEvent: false });
    this.selectionForm.get('wFactionBgd')?.enable({ emitEvent: false });

    this.fireteams = value.fireteams ?? [];
    this.operatives = this.fireteams.flatMap((ft: any) => ft.operatives ?? []);
    this.ploys = [...(value.ploys?.strat ?? []), ...(value.ploys?.tac ?? [])];
    this.equipment = (value.equipments ?? []).filter(
      (item: any) =>
        item.eqcategory === 'Equipment' || item.eqcategory === 'Rare Equipment'
    );
    this.tacops = value.tacops ?? [];
  }

  // ---------- Step state ----------

  get faction(): any {
    return this.selectionForm.get('wFaction')?.value;
  }

  get killTeam(): any {
    return this.selectionForm.get('wKillTeam')?.value;
  }

  get killTeamName(): string {
    return this.killTeam?.killteamname ?? '';
  }

  get itemName(): string {
    switch (this.cardType) {
      case 'operative':
        return this.card.name;
      case 'ploy':
        return this.card.ploy?.ployname ?? '';
      case 'equipment':
        return this.card.equipment?.eqname ?? '';
      case 'tacops':
        return this.card.tacops?.title ?? '';
      default:
        return '';
    }
  }

  get hasItem(): boolean {
    return !!this.itemName;
  }

  /** Steps done out of four: faction, kill team, card type, item. */
  get stepsDone(): number {
    return [this.faction, this.killTeam, this.cardType, this.hasItem].filter(
      Boolean
    ).length;
  }

  get isDesktop(): boolean {
    return (
      this.screenType === ScreenType.smallDesktop ||
      this.screenType === ScreenType.largeDesktop
    );
  }

  get isDual(): boolean {
    return this.dual && this.cardType === 'operative' && this.isDesktop;
  }

  get stepLabel(): string {
    const map: Record<string, string> = {
      operative: 'Operative',
      ploy: 'Ploy',
      equipment: 'Equipment',
      tacops: 'Tac Op',
    };
    return map[this.cardType] ?? 'Item';
  }

  get visibleEmblems(): any[] {
    if (this.showAllEmblems) {
      return this.backgroundImages;
    }
    const first = this.backgroundImages.slice(0, EMBLEMS_COLLAPSED);
    const current = this.backgroundImages.find(
      (b) => b.value === this.card.svgBckg
    );
    return current && !first.includes(current) ? [...first, current] : first;
  }

  // ---------- Preview sizing ----------

  get cardWidth(): number {
    return Math.max(100, Number(this.card.width) || 630);
  }

  get cardHeight(): number {
    return Math.max(100, Number(this.card.height) || 880);
  }

  get totalWidth(): number {
    return this.isDual ? this.cardWidth * 2 + DUAL_GAP : this.cardWidth;
  }

  get fitScale(): number {
    const availW = Math.max(160, this.paneWidth - (this.isDesktop ? 96 : 32));
    const availH = this.isDesktop
      ? Math.max(320, window.innerHeight - 64 - 60 - 150)
      : Infinity;
    return Math.min(1, availW / this.totalWidth, availH / this.cardHeight);
  }

  get scale(): number {
    return this.zoom ?? this.fitScale;
  }

  get textFitPercent(): number {
    return Math.round(this.textFit * 100);
  }

  get scalePercent(): number {
    return Math.round(this.scale * 100);
  }

  zoomBy(step: number) {
    const next = Math.round((this.scale + step) * 10) / 10;
    this.zoom = Math.min(2, Math.max(0.2, next));
  }

  fitToPane() {
    this.zoom = null;
  }

  // ---------- Actions ----------

  setCardType(type: CardType) {
    if (type === 'tacops' && !this.tacops.length) {
      return;
    }
    this.cardType = type;
    this.tacopsReset = false;
    this.selectionForm.get('wCardType')?.setValue(type);
  }

  /** Kept for callers that pass a raw value. */
  typeSelect(value: any) {
    this.setCardType(value);
  }

  setHeaderColor(value: string) {
    this.backgroundColor = value;
  }

  setHexColor(value: string) {
    const hex = value.trim();
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) {
      this.backgroundColor = hex.toLowerCase();
    }
  }

  setFontColor(value: string) {
    this.fontColor = value;
  }

  updateBckg(event: { value: string }) {
    this.selectionForm
      .get('wFactionBgd')
      ?.setValue(event.value, { emitEvent: false });
    this.cardsService.updateBckg(event.value);
  }

  setSize(dimension: 'width' | 'height', value: string | number) {
    const n = Math.round(Number(value));
    if (n >= 100 && n <= 4000) {
      this.cardsService.updateCard({ [dimension]: n });
    }
  }

  changePloySelect(event: any) {
    this.card.ploy = event;
  }

  changeEquipment(event: any) {
    this.card.equipment = event;
  }

  changeTacops(event: any) {
    this.card.tacops = event;
  }

  scrollToPreview() {
    this.previewPane?.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  downloadImage() {
    if (!this.cardType || !this.exportRoot) {
      return;
    }
    this.exportElement(this.exportRoot, this.itemName);
  }

  private exportElement(element: ElementRef<HTMLElement>, name?: string) {
    this.exporting = true;
    // html2canvas is only needed here, so it loads on the first export instead of with the page.
    import('html2canvas')
      .then(({ default: html2canvas }) =>
        // The preview is scaled with a CSS transform; render the clone at full size.
        html2canvas(element.nativeElement, {
          scale: 2.85,
          backgroundColor: null,
          width: this.totalWidth,
          height: this.cardHeight,
          onclone: (doc) => {
            doc
              .querySelectorAll<HTMLElement>('.kt-stage__scale')
              .forEach((el) => {
                el.style.transform = 'none';
              });
          },
        })
      )
      .then((canvas) => {
        const link = document.createElement('a');
        link.download = toFileName(name);
        link.href = canvas.toDataURL('image/png');
        link.click();
      })
      .finally(() => (this.exporting = false));
  }
}
