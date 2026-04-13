using Microsoft.AspNetCore.Mvc;
using SkyRoute.Core.Models;
using SkyRoute.Core.Models.Base;
using SkyRoute.Services;

namespace SkyRouteTravelApi.Controllers;

[ApiController]
[Route("api/flights")]
public class FlightsController(FlightSearchService search, AirportService airports) : ControllerBase
{
    [HttpPost("search")]
    public async Task<IActionResult> Search([FromBody] SearchRequest req)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        if (!DateOnly.TryParse(req.DepartureDate, out var departureDate))
            return BadRequest(new ApiError("INVALID_DATE", "departureDate must be a valid date in YYYY-MM-DD format."));

        if (departureDate < DateOnly.FromDateTime(DateTime.UtcNow.Date))
            return BadRequest(new ApiError("PAST_DATE", "departureDate cannot be in the past."));

        if (!Enum.TryParse<CabinClass>(req.CabinClass, ignoreCase: true, out var cabinClass))
            return BadRequest(new ApiError("INVALID_CABIN", "cabinClass must be one of: economy, business, first."));

        var origin = airports.GetByCode(req.OriginCode);
        if (origin is null)
            return BadRequest(new ApiError("AIRPORT_NOT_FOUND", $"Origin airport '{req.OriginCode}' not found."));

        var destination = airports.GetByCode(req.DestinationCode);
        if (destination is null)
            return BadRequest(new ApiError("AIRPORT_NOT_FOUND", $"Destination airport '{req.DestinationCode}' not found."));

        if (origin.Code.Equals(destination.Code, StringComparison.OrdinalIgnoreCase))
            return BadRequest(new ApiError("SAME_AIRPORT", "Origin and destination must be different."));

        var flights = await search.SearchAsync(origin, destination, departureDate, req.Passengers, cabinClass);
        return Ok(ResponseDto<IEnumerable<Flight>>.CreateResponse(flights));
    }
}
