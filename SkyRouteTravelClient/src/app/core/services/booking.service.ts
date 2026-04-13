import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BookingConfirmation, BookingRequest } from '../models/booking.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private http = inject(HttpClient);

  confirmBooking(request: BookingRequest): Observable<BookingConfirmation> {
    return this.http
      .post<{ data: BookingConfirmation }>(`${environment.apiBaseUrl}/api/bookings`, {
        flightId:   request.flight.id,
        passengers: request.passengers,
      })
      .pipe(map(res => res.data));
  }
}
