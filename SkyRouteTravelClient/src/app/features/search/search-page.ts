import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SearchForm } from './components/search-form/search-form';
import { SearchStateService } from '../../core/services/state/search-state.service';
import { SearchQuery } from '../../core/models/search-query.model';

@Component({
  selector: 'app-search-page',
  imports: [SearchForm],
  templateUrl: './search-page.html',
  styleUrl: './search-page.css'
})
export class SearchPage {
  private state  = inject(SearchStateService);
  private router = inject(Router);

  onSearch(query: SearchQuery): void {
    this.state.setQuery(query);
    this.router.navigate(['/results']);
  }
}
