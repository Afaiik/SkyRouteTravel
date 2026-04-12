import { Component, input, output } from '@angular/core';
import { SortOption } from '../../../../core/models/flight.model';

interface SortButton {
  value: SortOption;
  label: string;
}

@Component({
  selector: 'app-sort-controls',
  templateUrl: './sort-controls.html',
  styleUrl: './sort-controls.css'
})
export class SortControls {
  current    = input<SortOption>('price-asc');
  sortChange = output<SortOption>();

  readonly buttons: SortButton[] = [
    { value: 'price-asc',  label: 'Price ↑' },
    { value: 'price-desc', label: 'Price ↓' },
    { value: 'duration',   label: 'Duration' },
    { value: 'departure',  label: 'Departure' },
  ];

  select(opt: SortOption): void {
    this.sortChange.emit(opt);
  }
}
