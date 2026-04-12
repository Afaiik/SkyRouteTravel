using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Mvc;
using SkyRoute.Core.Models;
using SkyRoute.Services;

namespace SkyRouteTravelApi.Controllers;

[ApiController]
[Route("api/bookings")]
public class BookingsController(BookingService bookings) : ControllerBase
{
    private static readonly Regex InternationalDocPattern = new(@"^[A-Z0-9]{6,9}$", RegexOptions.Compiled);
    private static readonly Regex DomesticDocPattern      = new(@"^[A-Z0-9\-]{5,20}$", RegexOptions.Compiled);

    [HttpPost]
    public IActionResult Book([FromBody] BookingRequest req)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var flight = bookings.GetFlight(req.FlightId);
        if (flight is null)
            return NotFound(new ApiError("FLIGHT_NOT_FOUND", $"Flight '{req.FlightId}' not found or has expired."));

        if (req.Passengers.Count != flight.Passengers)
            return BadRequest(new ApiError(
                "PASSENGER_COUNT_MISMATCH",
                $"Expected {flight.Passengers} passenger(s) but received {req.Passengers.Count}."));

        var isInternational = !flight.Origin.CountryCode.Equals(
            flight.Destination.CountryCode, StringComparison.OrdinalIgnoreCase);

        var docPattern = isInternational ? InternationalDocPattern : DomesticDocPattern;
        var invalidDocs = req.Passengers
            .Where(p => !docPattern.IsMatch(p.DocumentNumber))
            .Select(p => p.FullName)
            .ToList();

        if (invalidDocs.Count > 0)
            return BadRequest(new ApiError(
                "INVALID_DOCUMENT",
                $"Invalid document number for: {string.Join(", ", invalidDocs)}. " +
                (isInternational
                    ? "International flights require 6-9 alphanumeric characters."
                    : "Domestic flights require 5-20 alphanumeric characters or hyphens.")));

        var confirmation = bookings.Confirm(flight, req.Passengers);
        return Created("", confirmation);
    }
}
