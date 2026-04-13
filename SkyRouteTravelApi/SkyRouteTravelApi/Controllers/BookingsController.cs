using Microsoft.AspNetCore.Mvc;
using SkyRoute.Core.Models;
using SkyRoute.Services;
using SkyRouteTravelApi.Controllers.Base;

namespace SkyRouteTravelApi.Controllers;

[ApiController]
[Route("api/bookings")]
public class BookingsController(BookingService bookings) : BaseApiController<BookingService>(bookings)
{
    [HttpPost]
    public IActionResult Book([FromBody] BookingRequest req)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        return Created("", Execute(() => bookings.Confirm(req)));
    }
}
