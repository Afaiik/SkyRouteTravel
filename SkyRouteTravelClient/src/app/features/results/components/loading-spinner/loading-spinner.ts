import { Component } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  template: `
    <div class="spinner-wrapper" aria-live="polite" aria-label="Loading flights">
      <div class="spinner"></div>
      <p class="spinner__text">Searching flights…</p>
    </div>
  `,
  styleUrl: './loading-spinner.css'
})
export class LoadingSpinner {}
