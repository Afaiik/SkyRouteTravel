import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { SearchStateService } from './core/services/state/search-state.service';

const resultsGuard: CanActivateFn = () => {
  const state = inject(SearchStateService);
  return state.query() !== null
    ? true
    : inject(Router).parseUrl('/search');
};

const bookingGuard: CanActivateFn = () => {
  const state = inject(SearchStateService);
  return state.selected() !== null
    ? true
    : inject(Router).parseUrl('/search');
};

export const routes: Routes = [
  { path: '', redirectTo: 'search', pathMatch: 'full' },
  {
    path: 'search',
    loadComponent: () =>
      import('./features/search/search-page').then(m => m.SearchPage)
  },
  {
    path: 'results',
    loadComponent: () =>
      import('./features/results/results-page').then(m => m.ResultsPage),
    canActivate: [resultsGuard]
  },
  {
    path: 'booking',
    loadComponent: () =>
      import('./features/booking/booking-page').then(m => m.BookingPage),
    canActivate: [bookingGuard]
  },
  { path: '**', redirectTo: 'search' }
];
