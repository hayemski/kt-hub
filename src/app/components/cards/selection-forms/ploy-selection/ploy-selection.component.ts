import {
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup } from '@angular/forms';
import { Card, Ploy } from '../../card';

@Component({
  selector: 'app-ploy-selection',
  templateUrl: './ploy-selection.component.html',
  styleUrls: ['./ploy-selection.component.scss'],
})
export class PloySelectionComponent implements OnInit, OnChanges {
  @Input() card!: Card;
  @Input() ploys: Ploy[] = [];
  @Output() ployEmitter = new EventEmitter<Ploy>();

  private destroyRef = inject(DestroyRef);

  weaponForm = new FormGroup({
    wPloy: new FormControl<Ploy | null>(null),
  });

  get strategic(): Ploy[] {
    return (this.ploys ?? []).filter((p) => p?.ploytype === 'S');
  }

  get tactical(): Ploy[] {
    return (this.ploys ?? []).filter((p) => p?.ploytype === 'T');
  }

  /** Ploys without a known type, so nothing is ever hidden. */
  get other(): Ploy[] {
    return (this.ploys ?? []).filter((p) => p?.ploytype !== 'S' && p?.ploytype !== 'T');
  }

  ngOnInit() {
    if (this.card?.ploy && this.ploys?.includes(this.card.ploy)) {
      this.weaponForm.get('wPloy')?.setValue(this.card.ploy, { emitEvent: false });
    }

    this.weaponForm
      .get('wPloy')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        if (value) {
          this.ployEmitter.emit(value);
        }
      });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['ploys'] && !changes['ploys'].firstChange) {
      this.weaponForm.get('wPloy')?.setValue(null, { emitEvent: false });
    }
  }
}
