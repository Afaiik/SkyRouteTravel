using Microsoft.AspNetCore.Mvc;
using SkyRoute.Core.Models.Base;

namespace SkyRouteTravelApi.Controllers.Base;

/// <summary>
/// Base Api Controller, contains all the shared logic among controllers
/// </summary>
/// <typeparam name="TService"></typeparam>
public abstract class BaseApiController<TService> : ControllerBase
{
    /// <summary>
    /// Service being used by the controller
    /// </summary>
    protected readonly TService _service;

    /// <summary>
    /// Constructor
    /// </summary>
    /// <param name="service"></param>
    protected BaseApiController(TService service)
    {
        _service = service;
    }

    /// <summary>
    /// Executes a service action
    /// </summary>
    /// <typeparam name="T"></typeparam>
    /// <param name="serviceAction"></param>
    /// <returns></returns>
    protected ResponseDto<T> Execute<T>(Func<T> serviceAction)
        => ResponseDto<T>.CreateResponse(serviceAction.Invoke());

    /// <summary>
    /// Executes a service action async
    /// </summary>
    /// <typeparam name="T"></typeparam>
    /// <param name="serviceAction"></param>
    /// <returns></returns>
    protected async Task<ResponseDto<T>> ExecuteAsync<T>(Func<Task<T>> serviceAction)
        => ResponseDto<T>.CreateResponse(await serviceAction.Invoke());

}
