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
import { Card, Equipment } from '../../card';

@Component({
  selector: 'app-equipment-selection',
  templateUrl: './equipment-selection.component.html',
  styleUrls: ['./equipment-selection.component.css'],
})
export class EquipmentSelectionComponent implements OnInit, OnChanges {
  @Input() card!: Card;
  @Input() equipment: Equipment[] = [];
  @Output() equipmentEmitter = new EventEmitter<Equipment>();

  private destroyRef = inject(DestroyRef);

  weaponForm = new FormGroup({
    wEquipment: new FormControl<Equipment | null>(null),
  });

  ngOnInit() {
    if (this.card?.equipment && this.equipment?.includes(this.card.equipment)) {
      this.weaponForm
        .get('wEquipment')
        ?.setValue(this.card.equipment, { emitEvent: false });
    }

    this.weaponForm
      .get('wEquipment')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        if (value) {
          this.equipmentEmitter.emit(value);
        }
      });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['equipment'] && !changes['equipment'].firstChange) {
      this.weaponForm.get('wEquipment')?.setValue(null, { emitEvent: false });
    }
  }
}
