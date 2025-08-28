using Microsoft.Extensions.ML;
using WebApp1.Helpers;
using WebApp1.Models;
using WebApp1.Services.Interfaces;
using static MLStudentExpelModel;

namespace WebApp1.Services;

public sealed class ExpelService(PredictionEnginePool<ModelInput, ModelOutput> predictionEnginePool, IOpenAIService openAIService) : IExpelService
{
    public async Task<List<StudentPredictionResult>> PredictExpulsionAsync(IFormFile file,
        CancellationToken cancellationToken)
    {
        CsvHelper.Validate(file);
        var students = await CsvHelper.ReadAsync(file, cancellationToken);
        var avg = new AverageStudent
        {
            AcademicSatisfaction = Math.Round(students.Average(x => x.AcademicSatisfaction), 2),
            UniversitySupport = Math.Round(students.Average(x => x.UniversitySupport), 2),
            Attendance = Math.Round(students.Average(x => x.Attendance), 2),
            FamilyIncome = Math.Round(students.Average(x => x.FamilyIncome), 2),
            SocialActivity = Math.Round(students.Average(x => x.SocialActivity), 2),
            AcademicPerformance = Math.Round(students.Average(x => x.AcademicPerformance), 2),
        };
        var predictions = students
            .Select(s =>
            {
                var r = predictionEnginePool.Predict(s.ToModelInput());
                return new StudentPredictionResult
                {
                    Expelled = r.PredictedLabel > 0 ? "YES" : "NO",
                    Score = r.Score,
                    StudentInfo = s,
                    Avg = avg
                };
            })
            .ToList();

        return predictions;
    }

    public async Task<StudentPredictionResult?> AnalizePredictionResult(StudentPredictionResult predictedResult,
        CancellationToken cancellationToken)
    {
        var llmResponse = await openAIService.AnalyzeStudentAsync(predictedResult);
        if (llmResponse is not null)
            predictedResult.Analize = llmResponse;
        return predictedResult;
    }
}