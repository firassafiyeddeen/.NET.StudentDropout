using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Caching.Memory;
using WebApp1.Models;
using WebApp1.Services.Interfaces;

namespace WebApp1;

public static class MlEndpoints
{
    public static IEndpointRouteBuilder MapMlEndpoints(this IEndpointRouteBuilder routeBuilder)
    {
        var ml = routeBuilder.MapGroup("/ml")
            .WithTags("ml")
            .AllowAnonymous();

        ml.MapGet("template", () =>
        {
            var filePath = Path.Combine(AppContext.BaseDirectory, "template.csv");
            return Results.File(filePath, "text/csv", "template.csv");
        });

        ml.MapPost("predict", async (
            IFormFile file,
            [FromServices] IExpelService expelService,
            CancellationToken cancellationToken) =>
        {
            var result = await expelService.PredictExpulsionAsync(file, cancellationToken);
            return TypedResults.Ok(result);
        }).DisableAntiforgery();

        ml.MapPost("predictOne", async (
            StudentPredictionResult studentPrediction,
            [FromServices] IExpelService expelService,
            [FromServices] IMemoryCache cache,
            CancellationToken cancellationToken) =>
        {
            var cacheKey = $"predict:{studentPrediction.StudentInfo.StudentID}";
            if (!cache.TryGetValue(cacheKey, out StudentPredictionResult result))
            {
                result = await expelService.AnalizePredictionResult(studentPrediction, cancellationToken);
                var options = new MemoryCacheEntryOptions
                {
                    AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(2)
                };

                cache.Set(cacheKey, result, options);
            }
            return TypedResults.Ok(result);
        }).DisableAntiforgery();

        ml.MapPost("report", async (
            IFormFile file,
            [FromServices] IReportService reportService,
            CancellationToken cancellationToken) =>
        {
            var result = await reportService.GenerateReportAsync(file, cancellationToken);

            return Results.File(result, "application/pdf", "report.pdf");
        }).DisableAntiforgery();

        ml.MapPost("generatePdf", async (
            StudentPredictionResultWrapper request,
            [FromServices] IReportService reportService,
            CancellationToken cancellationToken) =>
        {
            var result = await reportService.GeneratePdfAsync(request.PredictionString, cancellationToken);
            return Results.File(result, "application/pdf", "report.pdf");
        });

        return routeBuilder;
    }
}