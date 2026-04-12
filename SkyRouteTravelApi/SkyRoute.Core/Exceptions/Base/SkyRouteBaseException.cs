namespace SkyRoute.Core.Exceptions.Base;

public partial class SkyRouteBaseException : Exception
{
    public SkyRouteBaseException() { }
    public SkyRouteBaseException(string message) : base(message) { }
    public SkyRouteBaseException(IEnumerable<string> messageList) : base(string.Join("\n", messageList)) { }
}
