using Microsoft.AspNetCore.Mvc;
using SkyRoute.Core.Models;
using SkyRoute.Services;
using SkyRouteTravelApi.Controllers.Base;

namespace SkyRouteTravelApi.Controllers;

[ApiController]
[Route("api/flights")]
public class FlightsController(FlightSearchService search) : BaseApiController<FlightSearchService>(search)
{
    [HttpPost("search")]
    public async Task<IActionResult> Search([FromBody] SearchRequest req)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        return Ok(await ExecuteAsync(() => search.SearchAsync(req)));
    }
}
