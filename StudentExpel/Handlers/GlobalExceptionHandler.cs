using Microsoft.AspNetCore.Mvc;

namespace WebApp1.Handlers;

public sealed class GlobalExceptionHandler
{
    private readonly ILogger<GlobalExceptionHandler> _logger;

    private readonly RequestDelegate _next;

    public GlobalExceptionHandler(RequestDelegate next, ILogger<GlobalExceptionHandler> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task Invoke(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception exception)
        {
            _logger.LogError(exception, "Exception occured: {Message}", exception.Message);

            var problemDetails = PrepareProblemDetails(exception);

            context.Response.StatusCode = problemDetails.Status!.Value;

            await context.Response.WriteAsJsonAsync(problemDetails);
        }

        return;

        ProblemDetails PrepareProblemDetails(Exception exception)
        {
            return new ProblemDetails
            {
                Status = StatusCodes.Status500InternalServerError,
                Title = "Internal Server Error",
                Type = "https://datatracker.ietf.org/doc/html/rfc7231#section-6.6.1",
                Detail = exception.Message
            };
        }
    }
}