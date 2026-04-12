using System.ComponentModel.DataAnnotations;

namespace SkyRoute.Core.Models;

public class SearchRequest
{
    [Required] public string OriginCode { get; set; } = "";
    [Required] public string DestinationCode { get; set; } = "";
    [Required] public string DepartureDate { get; set; } = "";   // "YYYY-MM-DD"
    [Range(1, 9)] public int Passengers { get; set; }
    [Required] public string CabinClass { get; set; } = "";      // "economy"|"business"|"first"
}
