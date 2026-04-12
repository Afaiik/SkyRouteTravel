using System.ComponentModel.DataAnnotations;

namespace SkyRoute.Core.Models;

public class PassengerInfo
{
    [Required, MinLength(2)] public string FullName { get; set; } = "";
    [Required, EmailAddress]  public string Email { get; set; } = "";
    [Required]                public string DocumentNumber { get; set; } = "";
}
