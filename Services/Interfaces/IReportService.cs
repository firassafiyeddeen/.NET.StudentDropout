namespace WebApp1.Services.Interfaces;

public interface IReportService
{
    Task<byte[]> GenerateReportAsync(IFormFile file,
        CancellationToken cancellationToken);
}