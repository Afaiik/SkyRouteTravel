using SkyRoute.Core.Exceptions;
using SkyRoute.Core.Exceptions.Base;
using SkyRoute.Core.Models.Base;
using System.ComponentModel.DataAnnotations;
using System.Data.Common;
using System.Text.Json;

namespace SkyRouteTravelApi.Middlewares;

public class HttpTransactionHandlerMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<HttpTransactionHandlerMiddleware> _logger;
    /// <summary>
    /// 
    /// </summary>
    /// <param name="next"></param>
    /// <param name="logger"></param>
    /// <param name="configuration"></param>
    public HttpTransactionHandlerMiddleware(
        RequestDelegate next,
        ILogger<HttpTransactionHandlerMiddleware> logger,
        IConfiguration configuration)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            HandleResponseCode(context);
            await _next(context);
        }
        catch (Exception e)
        {
            await HandleException(context, e).ConfigureAwait(false);
        }
    }

    private static void HandleResponseCode(HttpContext context)
    {
        var responseStatusCode = context.Request.Method switch
        {
            string x when x == HttpMethods.Get.ToString() => StatusCodes.Status200OK,
            string x when x == HttpMethods.Post.ToString() => StatusCodes.Status201Created,
            string x when x == HttpMethods.Put.ToString() => StatusCodes.Status200OK,
            string x when x == HttpMethods.Patch.ToString() => StatusCodes.Status200OK,
            string x when x == HttpMethods.Delete.ToString() => StatusCodes.Status200OK,
            _ => StatusCodes.Status202Accepted
        };

        context.Response.StatusCode = responseStatusCode;
        context.Response.Headers.Remove("X-Powered-By");
    }

    private async Task HandleException(HttpContext context, Exception exception, string? customMessage = null)
    {
        if (context.Response.HasStarted)
        {
            _logger.LogError(exception, "No se pudo escribir la respuesta de error porque la respuesta ya fue iniciada.");
            return;
        }

        context.Response.ContentType = "application/problem+json";

        var statusCode = exception switch
        {
            ValidationException => StatusCodes.Status406NotAcceptable,
            InvalidOperationException => StatusCodes.Status406NotAcceptable,
            NotFoundException => StatusCodes.Status404NotFound,
            ArgumentException => StatusCodes.Status400BadRequest,
            HttpRequestException => StatusCodes.Status400BadRequest,
            SkyRouteBaseException => StatusCodes.Status500InternalServerError,
            DbException => StatusCodes.Status500InternalServerError,
            _ => StatusCodes.Status500InternalServerError,
        };

        var result = JsonSerializer.Serialize(new ResponseDto
        {
            ErrorMessage = customMessage ?? exception.Message
        });

        _logger.LogError(result);

        context.Response.StatusCode = statusCode;
        context.Response.Headers.Remove("X-Powered-By");
        await context.Response.WriteAsync(result);
    }
}
