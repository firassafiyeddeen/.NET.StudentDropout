using Microsoft.AspNetCore.Mvc;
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

        ml.MapPost("predictOne/{id:int}", async (
            IFormFile file,
            [FromRoute] int id,
            [FromServices] IExpelService expelService,
            CancellationToken cancellationToken) =>
        {
            var result = await expelService.PredictExpulsionByIdAsync(file, id, cancellationToken);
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

        return routeBuilder;
    }
}