using SkyRoute.Core.Exceptions.Base;

namespace SkyRoute.Core.Exceptions;

public class NotFoundException : SkyRouteBaseException
{
    public NotFoundException() { }
    public NotFoundException(string message) : base(message) { }
}
