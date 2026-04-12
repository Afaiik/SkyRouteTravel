using SkyRoute.Core.Models;

namespace SkyRoute.Infrastructure.Providers;

public interface IFlightProvider
{
    string ProviderName { get; }
    Task<IEnumerable<Flight>> SearchFlightsAsync(
        Airport origin,
        Airport destination,
        DateOnly departureDate,
        int passengers,
        CabinClass cabinClass);
}
