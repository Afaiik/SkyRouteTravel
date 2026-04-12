import { Component, input, output } from '@angular/core';
import { BookingConfirmation as Confirmation } from '../../../../core/models/booking.model';

@Component({
  selector: 'app-booking-confirmation',
  templateUrl: './booking-confirmation.html',
  styleUrl: './booking-confirmation.css',
})
export class BookingConfirmationComponent {
  confirmation = input.required<Confirmation>();
  searchAgain  = output<void>();

  onSearchAgain(): void {
    this.searchAgain.emit();
  }
}
