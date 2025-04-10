using WebApp1.Extensions;
using WebApp1.Helpers;
using WebApp1.Models;
using WebApp1.Services.Interfaces;

namespace WebApp1.Services;

public sealed class ExpelService : IExpelService
{
    public async Task<List<StudentPredictionResult>> PredictExpulsionAsync(IFormFile file,
        CancellationToken cancellationToken)
    {
        CsvHelper.Validate(file);
        var students = await CsvHelper.ReadAsync(file, cancellationToken);

        var predictions = students
            .Select((student, index) => student.MapToPredictionResult(index))
            .ToList();

        return predictions;
    }
    
    public async Task<StudentPredictionResult?> PredictExpulsionByIdAsync(IFormFile file, int id,
        CancellationToken cancellationToken)
    {
        CsvHelper.Validate(file);
        var students = await CsvHelper.ReadAsync(file, cancellationToken);

        var prediction = students
            .Select((student, index) => student.MapToPredictionResult(index))
            .FirstOrDefault(x => x.Id == id);

        return prediction;
    }
}