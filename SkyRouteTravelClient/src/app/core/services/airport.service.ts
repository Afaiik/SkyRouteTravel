import { Injectable } from '@angular/core';
import { Airport } from '../models/airport.model';

const AIRPORTS: Airport[] = [
  { code: 'JFK', name: 'John F. Kennedy International', city: 'New York',    country: 'United States', countryCode: 'US' },
  { code: 'LAX', name: 'Los Angeles International',     city: 'Los Angeles', country: 'United States', countryCode: 'US' },
  { code: 'ORD', name: "O'Hare International",          city: 'Chicago',     country: 'United States', countryCode: 'US' },
  { code: 'MIA', name: 'Miami International',           city: 'Miami',       country: 'United States', countryCode: 'US' },
  { code: 'LHR', name: 'Heathrow',                      city: 'London',      country: 'United Kingdom', countryCode: 'GB' },
  { code: 'CDG', name: 'Charles de Gaulle',             city: 'Paris',       country: 'France',         countryCode: 'FR' },
  { code: 'MAD', name: 'Adolfo Suárez Madrid–Barajas',  city: 'Madrid',      country: 'Spain',          countryCode: 'ES' },
];

@Injectable({ providedIn: 'root' })
export class AirportService {
  getAll(): Airport[] {
    return AIRPORTS;
  }

  getByCode(code: string): Airport | undefined {
    return AIRPORTS.find(a => a.code === code);
  }
}
