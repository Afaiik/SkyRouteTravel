import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Flight } from '../core/models/flight.model';
import { SearchQuery, CabinClass } from '../core/models/search-query.model';
import { FlightProvider } from './flight-provider.interface';

function seedHash(from: string, to: string): number {
  return (from + to).split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
}

function baseFare(from: string, to: string, cabin: CabinClass): number {
  const seed = seedHash(from, to);
  const ranges: Record<CabinClass, [number, number]> = {
    economy:  [80,  450],
    business: [350, 1800],
    first:    [900, 5000],
  };
  const [min, max] = ranges[cabin];
  return min + (seed % (max - min));
}

function computePrice(base: number): number {
  return Math.round(base * 1.15 * 100) / 100;
}

function addMinutes(isoDate: string, offsetHours: number, durationMin: number): { dep: string; arr: string } {
  const dep = new Date(`${isoDate}T${String(offsetHours).padStart(2, '0')}:00:00`);
  const arr = new Date(dep.getTime() + durationMin * 60_000);
  return { dep: dep.toISOString(), arr: arr.toISOString() };
}

function flightDuration(from: string, to: string): number {
  const seed = seedHash(from, to);
  return 90 + (seed % 600);
}

@Injectable()
export class GlobalAirProvider implements FlightProvider {
  readonly providerName = 'GlobalAir';

  searchFlights(query: SearchQuery): Observable<Flight[]> {
    const { origin, destination, departureDate, passengers, cabinClass } = query;
    const base = baseFare(origin.code, destination.code, cabinClass);
    const pricePerPassenger = computePrice(base);
    const totalPrice = Math.round(pricePerPassenger * passengers * 100) / 100;
    const duration = flightDuration(origin.code, destination.code);

    const departureTimes = [6, 11, 17];
    const flights: Flight[] = departureTimes.map((hour, i) => {
      const { dep, arr } = addMinutes(departureDate, hour, duration + i * 15);
      return {
        id:               `GA-${origin.code}${destination.code}-${i}`,
        provider:         'GlobalAir',
        flightNumber:     `GA${1000 + seedHash(origin.code, destination.code) % 900 + i}`,
        origin,
        destination,
        departureTime:    dep,
        arrivalTime:      arr,
        durationMinutes:  duration + i * 15,
        cabinClass,
        pricePerPassenger,
        totalPrice,
        passengers,
      };
    });

    return of(flights).pipe(delay(600 + Math.random() * 300));
  }
}
