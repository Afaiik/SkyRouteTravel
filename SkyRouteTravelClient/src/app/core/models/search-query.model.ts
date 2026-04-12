import { Airport } from './airport.model';

export type CabinClass = 'economy' | 'business' | 'first';

export interface SearchQuery {
  origin: Airport;
  destination: Airport;
  departureDate: string;
  passengers: number;
  cabinClass: CabinClass;
}
