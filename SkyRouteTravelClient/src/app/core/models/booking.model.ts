import { Flight } from './flight.model';

export interface PassengerInfo {
  fullName: string;
  email: string;
  documentNumber: string;
}

export interface BookingRequest {
  flight: Flight;
  passengers: PassengerInfo[];
}

export interface BookingConfirmation {
  referenceCode: string;
  flight: Flight;
  passengers: PassengerInfo[];
  bookedAt: string;
}
