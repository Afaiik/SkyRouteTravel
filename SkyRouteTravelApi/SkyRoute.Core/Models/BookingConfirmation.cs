namespace SkyRoute.Core.Models;

public record BookingConfirmation(
    string ReferenceCode,
    Flight Flight,
    List<PassengerInfo> Passengers,
    DateTime BookedAt
);
