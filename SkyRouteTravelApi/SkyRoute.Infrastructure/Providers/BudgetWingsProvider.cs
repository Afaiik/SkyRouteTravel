using SkyRoute.Core.Models;

namespace SkyRoute.Infrastructure.Providers;

public class BudgetWingsProvider : IFlightProvider
{
    public string ProviderName => "BudgetWings";

    public Task<IEnumerable<Flight>> SearchFlightsAsync(
        Airport origin,
        Airport destination,
        DateOnly departureDate,
        int passengers,
        CabinClass cabinClass)
    {
        var baseFare = BaseFare(origin.Code, destination.Code, cabinClass);
        var pricePerPassenger = ComputePrice(baseFare);
        var totalPrice = Math.Round(pricePerPassenger * passengers, 2);

        var departureTimes = new[] { 8, 14, 20 };
        var durationMinutes = 75 + (SeedHash(origin.Code, destination.Code) % 540);

        var flights = departureTimes.Select((hour, i) =>
        {
            var departure = departureDate.ToDateTime(new TimeOnly(hour, 0));
            var arrival = departure.AddMinutes(durationMinutes);
            return new Flight(
                Id: $"BW-{origin.Code}{destination.Code}-{i}",
                Provider: ProviderName,
                FlightNumber: $"BW{200 + i + SeedHash(origin.Code, destination.Code) % 800}",
                Origin: origin,
                Destination: destination,
                DepartureTime: departure,
                ArrivalTime: arrival,
                DurationMinutes: durationMinutes,
                CabinClass: cabinClass,
                PricePerPassenger: pricePerPassenger,
                TotalPrice: totalPrice,
                Passengers: passengers
            );
        });

        return Task.FromResult(flights);
    }

    private static int SeedHash(string from, string to) =>
        (from + to).Sum(c => (int)c);

    private static decimal BaseFare(string from, string to, CabinClass cabin)
    {
        var seed = SeedHash(from, to);
        var (min, max) = cabin switch
        {
            CabinClass.Economy  => (80,  450),
            CabinClass.Business => (350, 1800),
            CabinClass.First    => (900, 5000),
            _ => (80, 450)
        };
        return min + (seed % (max - min));
    }

    private static decimal ComputePrice(decimal baseFare) =>
        Math.Max(Math.Round(baseFare * 0.90m, 2), 29.99m);
}
