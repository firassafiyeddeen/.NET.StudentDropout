using WebApp1.Models;

namespace WebApp1.Services.Interfaces;

public interface IExpelService
{
    Task<List<StudentPredictionResult>> PredictExpulsionAsync(IFormFile file, CancellationToken cancellationToken);

    Task<StudentPredictionResult?> PredictExpulsionByIdAsync(IFormFile file, int id,
        CancellationToken cancellationToken);
}
