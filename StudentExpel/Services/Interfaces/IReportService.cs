using Microsoft.AspNetCore.Mvc.ModelBinding.Binders;

namespace WebApp1.Services.Interfaces;

public interface IReportService
{
    Task<byte[]> GeneratePdfAsync(string predictionString, CancellationToken cancellationToken);
    Task<byte[]> GenerateReportAsync(IFormFile file,
        CancellationToken cancellationToken);
}