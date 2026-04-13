using System.Collections.Concurrent;
using System.Text.RegularExpressions;
using SkyRoute.Core.Exceptions;
using SkyRoute.Core.Models;

namespace SkyRoute.Services;

public class BookingService
{
    private static readonly Regex InternationalDocPattern = new(@"^[A-Z0-9]{6,9}$", RegexOptions.Compiled);
    private static readonly Regex DomesticDocPattern      = new(@"^[A-Z0-9\-]{5,20}$", RegexOptions.Compiled);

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

    public BookingConfirmation Confirm(BookingRequest req)
    {
        var flight = GetFlight(req.FlightId)
            ?? throw new NotFoundException($"Flight '{req.FlightId}' not found or has expired.");

        if (req.Passengers.Count != flight.Passengers)
            throw new ArgumentException(
                $"Expected {flight.Passengers} passenger(s) but received {req.Passengers.Count}.");

        var isInternational = !flight.Origin.CountryCode.Equals(
            flight.Destination.CountryCode, StringComparison.OrdinalIgnoreCase);

        var docPattern = isInternational ? InternationalDocPattern : DomesticDocPattern;
        var invalidDocs = req.Passengers
            .Where(p => !docPattern.IsMatch(p.DocumentNumber))
            .Select(p => p.FullName)
            .ToList();

        if (invalidDocs.Count > 0)
            throw new ArgumentException(
                $"Invalid document number for: {string.Join(", ", invalidDocs)}. " +
                (isInternational
                    ? "International flights require 6-9 alphanumeric characters."
                    : "Domestic flights require 5-20 alphanumeric characters or hyphens."));

        var referenceCode = $"SKY-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid().ToString("N")[..4].ToUpper()}";
        return new BookingConfirmation(referenceCode, flight, req.Passengers, DateTime.UtcNow);
    }
}
