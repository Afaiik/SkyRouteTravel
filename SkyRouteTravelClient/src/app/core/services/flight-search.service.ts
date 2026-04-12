import { Injectable, inject } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Flight } from '../models/flight.model';
import { SearchQuery } from '../models/search-query.model';
import { FLIGHT_PROVIDERS, FlightProvider } from '../../providers/flight-provider.interface';

@Injectable({ providedIn: 'root' })
export class FlightSearchService {
  private providers = inject<FlightProvider[]>(FLIGHT_PROVIDERS);

  search(query: SearchQuery): Observable<Flight[]> {
    const requests = this.providers.map(p => p.searchFlights(query));
    return forkJoin(requests).pipe(
      map(results => results.flat())
    );
  }
}
