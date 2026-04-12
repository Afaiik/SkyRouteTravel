using Microsoft.AspNetCore.Mvc;
using SkyRoute.Core.Models;
using SkyRoute.Services;

namespace SkyRouteTravelApi.Controllers;

[ApiController]
[Route("api/airports")]
public class AirportsController(AirportService airports) : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll() => Ok(airports.GetAll());
}
