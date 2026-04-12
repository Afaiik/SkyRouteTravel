import { Component, input } from '@angular/core';
import { Flight } from '../../../../core/models/flight.model';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

@Component({
  selector: 'app-price-breakdown',
  templateUrl: './price-breakdown.html',
  styleUrl: './price-breakdown.css',
})
export class PriceBreakdown {
  flight = input.required<Flight>();

  get perPax()    { return formatCurrency(this.flight().pricePerPassenger); }
  get total()     { return formatCurrency(this.flight().totalPrice); }
  get passengers(){ return this.flight().passengers; }
}
