import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SearchStateService } from '../../core/services/state/search-state.service';
import { BookingService } from '../../core/services/booking.service';
import { PassengerInfo, BookingConfirmation } from '../../core/models/booking.model';
import { FlightSummary } from './components/flight-summary/flight-summary';
import { PriceBreakdown } from './components/price-breakdown/price-breakdown';
import { PassengerForm } from './components/passenger-form/passenger-form';
import { BookingConfirmationComponent } from './components/booking-confirmation/booking-confirmation';

@Component({
  selector: 'app-booking-page',
  imports: [FlightSummary, PriceBreakdown, PassengerForm, BookingConfirmationComponent],
  templateUrl: './booking-page.html',
  styleUrl: './booking-page.css',
})
export class BookingPage {
  private state          = inject(SearchStateService);
  private bookingService = inject(BookingService);
  private router         = inject(Router);

  flight       = this.state.selected;
  confirming   = signal(false);
  confirmation = signal<BookingConfirmation | null>(null);

  onConfirm(passengers: PassengerInfo[]): void {
    const flight = this.flight();
    if (!flight) return;

    this.confirming.set(true);
    this.bookingService.confirmBooking({ flight, passengers }).subscribe({
      next: result => {
        this.confirming.set(false);
        this.confirmation.set(result);
      },
      error: () => this.confirming.set(false),
    });
  }

  onBack(): void {
    this.router.navigate(['/results']);
  }

  onSearchAgain(): void {
    this.state.reset();
    this.router.navigate(['/search']);
  }
}
