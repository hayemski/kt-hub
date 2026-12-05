import {
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  ViewChild,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Card, Ploy } from './card';
import { FormGroup } from '@angular/forms';
import html2canvas from 'html2canvas';
import { allData } from 'src/app/data/compendium';
import { CardsService } from 'src/app/services/cards.service';
import { backgroundImages } from './cards-config';
import { CssUtilsService } from 'src/app/services/css-utils.service';
import { ScreenType } from 'src/app/models/screen-type';

/** Removes characters that are invalid in file names. */
export function toFileName(name: string | undefined, fallback = 'card'): string {
  const cleaned = (name ?? '').replace(/[\\/:*?"<>|]+/g, '').trim();
  return (cleaned || fallback) + '.png';
}

@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.scss'],
})
export class CardsComponent implements OnInit {
  @ViewChild('operativeCard', { static: false }) operativeCard?: ElementRef;
  @ViewChild('ployCard', { static: false }) ployCard?: ElementRef;
  @ViewChild('equipmentCard', { static: false }) equipmentCard?: ElementRef;
  @ViewChild('tacopsCard', { static: false }) tacopsCard?: ElementRef;

  private destroyRef = inject(DestroyRef);

  readonly ScreenType = ScreenType;

  dual = false;
  allData: any = allData;
  cardType!: string;
  fireteams: any[] = [];
  operatives: any[] = [];

  backgroundImages = backgroundImages;

  backgroundColor: any = '#c54c21';
  fontColor: any = '#ffffff';

  selectionForm!: FormGroup;

  card!: Card;
  ploys: Ploy[] = [];
  equipment: any[] = [];
  tacops: any[] = [];

  screenType!: ScreenType;

  constructor(
    private cardsService: CardsService,
    private cssUtilsService: CssUtilsService
  ) {}

  ngOnInit() {
    this.cssUtilsService.ScreenType$.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((data) => (this.screenType = data));

    this.cardsService.card$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data) => (this.card = data));

    this.cardsService.weaponForm$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data) => (this.selectionForm = data));

    // Restore lists when returning to this route with a kill team already selected.
    this.applyKillTeam(this.selectionForm.get('wKillTeam')?.value);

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
      });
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

  changePloySelect(event: any) {
    this.card.ploy = event;
  }

  changeEquipment(event: any) {
    this.card.equipment = event;
  }

  changeTacops(event: any) {
    this.card.tacops = event;
  }

  downloadImage() {
    switch (this.cardType) {
      case 'operative':
        return this.exportElement(this.operativeCard, this.card.name);
      case 'ploy':
        return this.exportElement(this.ployCard, this.card.ploy?.ployname);
      case 'equipment':
        return this.exportElement(this.equipmentCard, this.card.equipment?.eqname);
      case 'tacops':
        return this.exportElement(this.tacopsCard, this.card.tacops?.title);
      default:
        return;
    }
  }

  private exportElement(element: ElementRef | undefined, name?: string) {
    if (!element) {
      return;
    }
    html2canvas(element.nativeElement, { scale: 2.85 }).then((canvas) => {
      const link = document.createElement('a');
      link.download = toFileName(name);
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  }

  typeSelect(value: any) {
    this.cardType = value;
  }

  updateBckg(event: any) {
    this.cardsService.updateBckg(event.value);
  }
}
