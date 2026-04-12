using SkyRoute.Core.Models;

namespace SkyRoute.Services;

public class AirportService
{
    private static readonly List<Airport> Airports =
    [
        new("JFK", "John F. Kennedy International", "New York",    "United States",  "US"),
        new("LAX", "Los Angeles International",     "Los Angeles", "United States",  "US"),
        new("ORD", "O'Hare International",          "Chicago",     "United States",  "US"),
        new("MIA", "Miami International",           "Miami",       "United States",  "US"),
        new("LHR", "Heathrow",                      "London",      "United Kingdom", "GB"),
        new("CDG", "Charles de Gaulle",             "Paris",       "France",         "FR"),
        new("MAD", "Adolfo Suárez Madrid–Barajas",  "Madrid",      "Spain",          "ES"),
    ];

    public IEnumerable<Airport> GetAll() => Airports;

    public Airport? GetByCode(string code) =>
        Airports.FirstOrDefault(a => a.Code.Equals(code, StringComparison.OrdinalIgnoreCase));
}
