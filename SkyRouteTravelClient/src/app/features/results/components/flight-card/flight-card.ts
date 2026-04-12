import { Component, input, output } from '@angular/core';
import { Flight } from '../../../../core/models/flight.model';

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', hour12: false
  });
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

function formatCabin(cabin: string): string {
  return cabin === 'first' ? 'First Class' : cabin.charAt(0).toUpperCase() + cabin.slice(1);
}

@Component({
  selector: 'app-flight-card',
  templateUrl: './flight-card.html',
  styleUrl: './flight-card.css'
})
export class FlightCard {
  flight = input.required<Flight>();
  select = output<Flight>();

  get dep()        { return formatTime(this.flight().departureTime); }
  get arr()        { return formatTime(this.flight().arrivalTime); }
  get duration()   { return formatDuration(this.flight().durationMinutes); }
  get totalFmt()   { return formatCurrency(this.flight().totalPrice); }
  get perPaxFmt()  { return formatCurrency(this.flight().pricePerPassenger); }
  get cabinLabel() { return formatCabin(this.flight().cabinClass); }

  onSelect(): void {
    this.select.emit(this.flight());
  }
}
