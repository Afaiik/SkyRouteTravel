import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SearchForm } from './components/search-form/search-form';
import { SearchStateService } from '../../core/services/state/search-state.service';
import { FlightSearchService } from '../../core/services/flight-search.service';
import { SearchQuery } from '../../core/models/search-query.model';

@Component({
  selector: 'app-search-page',
  imports: [SearchForm],
  templateUrl: './search-page.html',
  styleUrl: './search-page.css'
})
export class SearchPage {
  private state         = inject(SearchStateService);
  private flightSearch  = inject(FlightSearchService);
  private router        = inject(Router);

  onSearch(query: SearchQuery): void {
    this.state.setQuery(query);
    this.state.setResults([]);
    this.state.setLoading(true);

    this.router.navigate(['/results']);

    this.flightSearch.search(query).subscribe({
      next: flights => {
        this.state.setResults(flights);
        this.state.setLoading(false);
      },
      error: () => {
        this.state.setLoading(false);
      }
    });
  }
}
