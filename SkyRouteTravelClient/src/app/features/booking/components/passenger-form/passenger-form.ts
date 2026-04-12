import { Component, inject, input, output, computed, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormArray, FormGroup, Validators } from '@angular/forms';
import { Flight } from '../../../../core/models/flight.model';
import { PassengerInfo } from '../../../../core/models/booking.model';

const PASSPORT_PATTERN = /^[A-Z0-9]{6,9}$/;
const NATIONAL_ID_PATTERN = /^[A-Z0-9\-]{5,20}$/;

@Component({
  selector: 'app-passenger-form',
  imports: [ReactiveFormsModule],
  templateUrl: './passenger-form.html',
  styleUrl: './passenger-form.css',
})
export class PassengerForm implements OnInit {
  flight     = input.required<Flight>();
  formSubmit = output<PassengerInfo[]>();
  cancelled  = output<void>();

  private fb = inject(FormBuilder);

  isInternational = computed(() =>
    this.flight().origin.countryCode !== this.flight().destination.countryCode
  );

  get documentLabel() {
    return this.isInternational() ? 'Passport Number' : 'National ID';
  }

  get documentPattern() {
    return this.isInternational() ? PASSPORT_PATTERN : NATIONAL_ID_PATTERN;
  }

  get documentHint() {
    return this.isInternational()
      ? '6–9 uppercase letters and digits (e.g. AB123456)'
      : '5–20 uppercase letters, digits or hyphens';
  }

  form!: FormGroup;

  get passengersArray(): FormArray {
    return this.form.get('passengers') as FormArray;
  }

  ngOnInit(): void {
    const groups = Array.from({ length: this.flight().passengers }, () =>
      this.buildPassengerGroup()
    );
    this.form = this.fb.group({ passengers: this.fb.array(groups) });
  }

  private buildPassengerGroup(): FormGroup {
    return this.fb.group({
      fullName:       ['', [Validators.required, Validators.minLength(2)]],
      email:          ['', [Validators.required, Validators.email]],
      documentNumber: ['', [Validators.required, Validators.pattern(this.documentPattern)]],
    });
  }

  passengerGroup(i: number): FormGroup {
    return this.passengersArray.at(i) as FormGroup;
  }

  fieldError(i: number, field: string): boolean {
    const ctrl = this.passengerGroup(i).get(field);
    return !!(ctrl?.invalid && ctrl.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const passengers: PassengerInfo[] = this.passengersArray.value;
    this.formSubmit.emit(passengers);
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
