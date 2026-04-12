import { Component, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { SearchStateService } from '../../core/services/state/search-state.service';
import { Flight, SortOption } from '../../core/models/flight.model';
import { FlightCard } from './components/flight-card/flight-card';
import { SortControls } from './components/sort-controls/sort-controls';
import { LoadingSpinner } from './components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-results-page',
  imports: [FlightCard, SortControls, LoadingSpinner, TitleCasePipe],
  templateUrl: './results-page.html',
  styleUrl: './results-page.css'
})
export class ResultsPage {
  private state  = inject(SearchStateService);
  private router = inject(Router);

  sortOption = signal<SortOption>('price-asc');

  query   = this.state.query;
  loading = this.state.loading;

  sortedFlights = computed(() => {
    const flights = [...this.state.results()];
    const opt = this.sortOption();
    switch (opt) {
      case 'price-asc':  return flights.sort((a, b) => a.totalPrice - b.totalPrice);
      case 'price-desc': return flights.sort((a, b) => b.totalPrice - a.totalPrice);
      case 'duration':   return flights.sort((a, b) => a.durationMinutes - b.durationMinutes);
      case 'departure':  return flights.sort(
        (a, b) => new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime()
      );
    }
  });

  onSortChange(opt: SortOption): void {
    this.sortOption.set(opt);
  }

  onFlightSelect(flight: Flight): void {
    this.state.selectFlight(flight);
    this.router.navigate(['/booking']);
  }

  onNewSearch(): void {
    this.router.navigate(['/search']);
  }
}
