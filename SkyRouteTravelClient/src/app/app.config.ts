import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { FLIGHT_PROVIDERS } from './providers/flight-provider.interface';
import { GlobalAirProvider } from './providers/global-air.provider';
import { BudgetWingsProvider } from './providers/budget-wings.provider';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: FLIGHT_PROVIDERS, useClass: GlobalAirProvider,  multi: true },
    { provide: FLIGHT_PROVIDERS, useClass: BudgetWingsProvider, multi: true },
  ]
};
