using System.Collections.Concurrent;
using SkyRoute.Core.Models;

namespace SkyRoute.Services;

public class BookingService
{
    private readonly ConcurrentDictionary<string, (Flight Flight, DateTime Timestamp)> _cache = new();

    public void RegisterFlights(IEnumerable<Flight> flights)
    {
        foreach (var flight in flights)
            _cache[flight.Id] = (flight, DateTime.UtcNow);
    }

    public Flight? GetFlight(string id)
    {
        if (_cache.TryGetValue(id, out var entry) &&
            DateTime.UtcNow - entry.Timestamp < TimeSpan.FromMinutes(30))
            return entry.Flight;
        return null;
    }

    public BookingConfirmation Confirm(Flight flight, List<PassengerInfo> passengers)
    {
        var referenceCode = $"SKY-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid().ToString("N")[..4].ToUpper()}";
        return new BookingConfirmation(referenceCode, flight, passengers, DateTime.UtcNow);
    }
}
