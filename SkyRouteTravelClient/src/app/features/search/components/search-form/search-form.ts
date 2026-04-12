import { Component, inject, output, signal, computed } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { AirportService } from '../../../../core/services/airport.service';
import { AirportSelector } from '../airport-selector/airport-selector';
import { SearchQuery, CabinClass } from '../../../../core/models/search-query.model';

function futureDateValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const selected = new Date(control.value + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selected >= today ? null : { pastDate: true };
}

function differentAirportsValidator(control: AbstractControl): ValidationErrors | null {
  const origin = control.get('origin')?.value;
  const destination = control.get('destination')?.value;
  if (origin && destination && origin === destination) {
    return { sameAirport: true };
  }
  return null;
}

@Component({
  selector: 'app-search-form',
  imports: [ReactiveFormsModule, AirportSelector],
  templateUrl: './search-form.html',
  styleUrl: './search-form.css'
})
export class SearchForm {
  searchSubmit = output<SearchQuery>();

  private fb = inject(FormBuilder);
  private airportService = inject(AirportService);

  airports = this.airportService.getAll();
  today = new Date().toISOString().split('T')[0];

  form = this.fb.group({
    origin:        ['', Validators.required],
    destination:   ['', Validators.required],
    departureDate: ['', [Validators.required, futureDateValidator]],
    passengers:    [1,  [Validators.required, Validators.min(1), Validators.max(9)]],
    cabinClass:    ['economy' as CabinClass, Validators.required],
  }, { validators: differentAirportsValidator });

  get originValue()      { return this.form.get('origin')!; }
  get destinationValue() { return this.form.get('destination')!; }
  get dateField()        { return this.form.get('departureDate')!; }
  get passengersField()  { return this.form.get('passengers')!; }

  onOriginChange(code: string): void {
    this.originValue.setValue(code);
  }

  onDestinationChange(code: string): void {
    this.destinationValue.setValue(code);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const origin      = this.airportService.getByCode(raw.origin!)!;
    const destination = this.airportService.getByCode(raw.destination!)!;

    this.searchSubmit.emit({
      origin,
      destination,
      departureDate: raw.departureDate!,
      passengers:    raw.passengers!,
      cabinClass:    raw.cabinClass as CabinClass,
    });
  }
}
