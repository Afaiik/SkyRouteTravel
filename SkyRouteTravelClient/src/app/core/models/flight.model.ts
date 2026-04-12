import { Airport } from './airport.model';
import { CabinClass } from './search-query.model';

export type SortOption = 'price-asc' | 'price-desc' | 'duration' | 'departure';

export interface Flight {
  id: string;
  provider: 'GlobalAir' | 'BudgetWings';
  flightNumber: string;
  origin: Airport;
  destination: Airport;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  cabinClass: CabinClass;
  pricePerPassenger: number;
  totalPrice: number;
  passengers: number;
}
