using SkyRoute.Core.Exceptions;
using SkyRoute.Core.Models;
using SkyRoute.Infrastructure.Providers;

namespace SkyRoute.Services;

public class FlightSearchService(IEnumerable<IFlightProvider> providers, BookingService bookingService, AirportService airportService)
{
    public async Task<IEnumerable<Flight>> SearchAsync(SearchRequest req)
    {
        if (!DateOnly.TryParse(req.DepartureDate, out var departureDate))
            throw new ArgumentException("departureDate must be a valid date in YYYY-MM-DD format.");

        if (departureDate < DateOnly.FromDateTime(DateTime.UtcNow.Date))
            throw new ArgumentException("departureDate cannot be in the past.");

        if (!Enum.TryParse<CabinClass>(req.CabinClass, ignoreCase: true, out var cabinClass))
            throw new ArgumentException("cabinClass must be one of: economy, business, first.");

        var origin = airportService.GetByCode(req.OriginCode)
            ?? throw new ArgumentException($"Origin airport '{req.OriginCode}' not found.");

        var destination = airportService.GetByCode(req.DestinationCode)
            ?? throw new ArgumentException($"Destination airport '{req.DestinationCode}' not found.");

        if (origin.Code.Equals(destination.Code, StringComparison.OrdinalIgnoreCase))
            throw new ArgumentException("Origin and destination must be different.");

        var results = await Task.WhenAll(
            providers.Select(p => p.SearchFlightsAsync(origin, destination, departureDate, req.Passengers, cabinClass)));

        var flights = results.SelectMany(f => f).ToList();
        bookingService.RegisterFlights(flights);
        return flights;
    }
}
