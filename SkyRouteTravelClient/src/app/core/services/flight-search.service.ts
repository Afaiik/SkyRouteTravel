import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Flight } from '../models/flight.model';
import { SearchQuery } from '../models/search-query.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FlightSearchService {
  private http = inject(HttpClient);

  search(query: SearchQuery): Observable<Flight[]> {
    return this.http
      .post<{ data: Flight[] }>(`${environment.apiBaseUrl}/api/flights/search`, {
        originCode:      query.origin.code,
        destinationCode: query.destination.code,
        departureDate:   query.departureDate,
        passengers:      query.passengers,
        cabinClass:      query.cabinClass,
      })
      .pipe(map(res => res.data));
  }
}
