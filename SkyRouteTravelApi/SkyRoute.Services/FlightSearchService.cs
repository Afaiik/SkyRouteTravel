using SkyRoute.Core.Models;
using SkyRoute.Infrastructure.Providers;

namespace SkyRoute.Services;

public class FlightSearchService(IEnumerable<IFlightProvider> providers, BookingService bookingService)
{
    public async Task<IEnumerable<Flight>> SearchAsync(
        Airport origin,
        Airport destination,
        DateOnly departureDate,
        int passengers,
        CabinClass cabinClass)
    {
        var results = await Task.WhenAll(
            providers.Select(p => p.SearchFlightsAsync(origin, destination, departureDate, passengers, cabinClass)));

        var flights = results.SelectMany(f => f).ToList();
        bookingService.RegisterFlights(flights);
        return flights;
    }
}
