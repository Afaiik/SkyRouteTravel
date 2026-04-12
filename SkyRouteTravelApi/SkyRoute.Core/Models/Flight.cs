namespace SkyRoute.Core.Models;

public record Flight(
    string Id,
    string Provider,
    string FlightNumber,
    Airport Origin,
    Airport Destination,
    DateTime DepartureTime,
    DateTime ArrivalTime,
    int DurationMinutes,
    CabinClass CabinClass,
    decimal PricePerPassenger,
    decimal TotalPrice,
    int Passengers
);
