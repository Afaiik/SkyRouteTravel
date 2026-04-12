import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Flight } from '../core/models/flight.model';
import { SearchQuery } from '../core/models/search-query.model';

export interface FlightProvider {
  readonly providerName: string;
  searchFlights(query: SearchQuery): Observable<Flight[]>;
}

export const FLIGHT_PROVIDERS = new InjectionToken<FlightProvider[]>(
  'FLIGHT_PROVIDERS'
);
