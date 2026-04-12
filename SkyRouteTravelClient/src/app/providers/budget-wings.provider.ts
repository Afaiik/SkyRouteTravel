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
  const discounted = Math.round(base * 0.90 * 100) / 100;
  return Math.max(discounted, 29.99);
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
export class BudgetWingsProvider implements FlightProvider {
  readonly providerName = 'BudgetWings';

  searchFlights(query: SearchQuery): Observable<Flight[]> {
    const { origin, destination, departureDate, passengers, cabinClass } = query;
    const base = baseFare(origin.code, destination.code, cabinClass);
    const pricePerPassenger = computePrice(base);
    const totalPrice = Math.round(pricePerPassenger * passengers * 100) / 100;
    const duration = flightDuration(origin.code, destination.code);

    const departureTimes = [8, 14, 20];
    const flights: Flight[] = departureTimes.map((hour, i) => {
      const { dep, arr } = addMinutes(departureDate, hour, duration + i * 20);
      return {
        id:               `BW-${origin.code}${destination.code}-${i}`,
        provider:         'BudgetWings',
        flightNumber:     `BW${500 + seedHash(origin.code, destination.code) % 400 + i}`,
        origin,
        destination,
        departureTime:    dep,
        arrivalTime:      arr,
        durationMinutes:  duration + i * 20,
        cabinClass,
        pricePerPassenger,
        totalPrice,
        passengers,
      };
    });

    return of(flights).pipe(delay(500 + Math.random() * 400));
  }
}
