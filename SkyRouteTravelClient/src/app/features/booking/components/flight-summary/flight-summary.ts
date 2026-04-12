import { Component, input } from '@angular/core';
import { Flight } from '../../../../core/models/flight.model';

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', hour12: false,
  });
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
  });
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function formatCabin(cabin: string): string {
  return cabin === 'first' ? 'First Class' : cabin.charAt(0).toUpperCase() + cabin.slice(1);
}

@Component({
  selector: 'app-flight-summary',
  templateUrl: './flight-summary.html',
  styleUrl: './flight-summary.css',
})
export class FlightSummary {
  flight = input.required<Flight>();

  get dep()      { return formatTime(this.flight().departureTime); }
  get arr()      { return formatTime(this.flight().arrivalTime); }
  get date()     { return formatDate(this.flight().departureTime); }
  get duration() { return formatDuration(this.flight().durationMinutes); }
  get cabin()    { return formatCabin(this.flight().cabinClass); }
}
