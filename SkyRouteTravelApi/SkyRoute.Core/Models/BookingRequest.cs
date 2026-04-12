using System.ComponentModel.DataAnnotations;

namespace SkyRoute.Core.Models;

public class BookingRequest
{
    [Required] public string FlightId { get; set; } = "";
    [Required, MinLength(1)] public List<PassengerInfo> Passengers { get; set; } = [];
}
