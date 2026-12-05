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
import { Card, Tacops } from '../../card';

@Component({
  selector: 'app-tacops-selection',
  templateUrl: './tacops-selection.component.html',
  styleUrls: ['./tacops-selection.component.css'],
})
export class TacopsSelectionComponent implements OnInit, OnChanges {
  @Input() card!: Card;
  @Input() tacops: Tacops[] = [];
  @Output() tacopsEmitter = new EventEmitter<Tacops>();

  private destroyRef = inject(DestroyRef);

  weaponForm = new FormGroup({
    wTacops: new FormControl<Tacops | null>(null),
  });

  ngOnInit() {
    if (this.card?.tacops && this.tacops?.includes(this.card.tacops)) {
      this.weaponForm.get('wTacops')?.setValue(this.card.tacops, { emitEvent: false });
    }

    this.weaponForm
      .get('wTacops')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        if (value) {
          this.tacopsEmitter.emit(value);
        }
      });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['tacops'] && !changes['tacops'].firstChange) {
      this.weaponForm.get('wTacops')?.setValue(null, { emitEvent: false });
    }
  }
}
