import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { BookingConfirmation, BookingRequest } from '../models/booking.model';

function randomAlpha(length: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  confirmBooking(request: BookingRequest): Observable<BookingConfirmation> {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const referenceCode = `SKY-${date}-${randomAlpha(4)}`;

    const confirmation: BookingConfirmation = {
      referenceCode,
      flight:     request.flight,
      passengers: request.passengers,
      bookedAt:   new Date().toISOString(),
    };

    return of(confirmation).pipe(delay(400));
  }
}
