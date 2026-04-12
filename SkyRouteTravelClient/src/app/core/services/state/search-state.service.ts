import { Injectable, signal } from '@angular/core';
import { Flight } from '../../models/flight.model';
import { SearchQuery } from '../../models/search-query.model';

@Injectable({ providedIn: 'root' })
export class SearchStateService {
  readonly query    = signal<SearchQuery | null>(null);
  readonly results  = signal<Flight[]>([]);
  readonly selected = signal<Flight | null>(null);
  readonly loading  = signal<boolean>(false);

  setQuery(q: SearchQuery): void {
    this.query.set(q);
  }

  setResults(flights: Flight[]): void {
    this.results.set(flights);
  }

  setLoading(val: boolean): void {
    this.loading.set(val);
  }

  selectFlight(flight: Flight): void {
    this.selected.set(flight);
  }

  reset(): void {
    this.query.set(null);
    this.results.set([]);
    this.selected.set(null);
    this.loading.set(false);
  }
}
