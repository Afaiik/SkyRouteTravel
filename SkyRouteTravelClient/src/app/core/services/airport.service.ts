import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { map } from 'rxjs/operators';
import { Airport } from '../models/airport.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AirportService {
  private http = inject(HttpClient);
  private cache: Airport[] = [];

  loadAirports(): Promise<void> {
    return firstValueFrom(
      this.http
        .get<{ data: Airport[] }>(`${environment.apiBaseUrl}/api/airports`)
        .pipe(map(res => res.data))
    ).then(airports => { this.cache = airports; });
  }

  getAll(): Airport[] { return this.cache; }

  getByCode(code: string): Airport | undefined {
    return this.cache.find(a => a.code === code);
  }
}
