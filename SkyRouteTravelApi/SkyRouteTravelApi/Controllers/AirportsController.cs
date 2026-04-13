using Microsoft.AspNetCore.Mvc;
using SkyRoute.Core.Models;
using SkyRoute.Core.Models.Base;
using SkyRoute.Services;
using SkyRouteTravelApi.Controllers.Base;

namespace SkyRouteTravelApi.Controllers;

[ApiController]
[Route("api/airports")]
public class AirportsController(AirportService airports) : BaseApiController<AirportService>(airports)
{
    [HttpGet]
    public IActionResult GetAll() => Ok(Execute<IEnumerable<Airport>>(() => airports.GetAll()));
}
