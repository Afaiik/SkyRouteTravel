import { Component, input, output } from '@angular/core';
import { Airport } from '../../../../core/models/airport.model';

@Component({
  selector: 'app-airport-selector',
  templateUrl: './airport-selector.html',
  styleUrl: './airport-selector.css'
})
export class AirportSelector {
  label    = input.required<string>();
  airports = input<Airport[]>([]);
  value    = input<string>('');
  valueChange = output<string>();

  onChange(code: string): void {
    this.valueChange.emit(code);
  }
}
