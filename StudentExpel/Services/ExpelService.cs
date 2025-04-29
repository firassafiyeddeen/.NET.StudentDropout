using Microsoft.Extensions.ML;
using System.Linq.Expressions;
using WebApp1.Extensions;
using WebApp1.Helpers;
using WebApp1.Models;
using WebApp1.Services.Interfaces;
using static MLStudentExpel;

namespace WebApp1.Services;

public sealed class ExpelService(PredictionEnginePool<ModelInput, ModelOutput> predictionEnginePool, IOpenAIService openAIService) : IExpelService
{
    public async Task<List<StudentPredictionResult>> PredictExpulsionAsync(IFormFile file,
        CancellationToken cancellationToken)
    {
        CsvHelper.Validate(file);
        var students = await CsvHelper.ReadAsync(file, cancellationToken);

        var predictions = students
            .Select(s =>
            {
                var r = predictionEnginePool.Predict(s.ToModelInput());
                return new StudentPredictionResult
                {
                    Expelled = r.PredictedLabel,
                    Score = r.Score,
                    StudentInfo = s
                };
            })
            .ToList();

        return predictions;
    }

    public async Task<StudentPredictionResult?> PredictExpulsionByIdAsync(IFormFile file, int id,
        CancellationToken cancellationToken)
    {
        CsvHelper.Validate(file);
        var students = await CsvHelper.ReadAsync(file, cancellationToken);
        var avg = new AverageStudent
        {
            Attendance = Math.Round(students.Average(x => x.Attendance), 2),
            ExtraCurricular = Math.Round(students.Average(x => x.ExtraCurricular), 2),
            FamilyIncome = Math.Round(students.Average(x => x.FamilyIncome), 2),
            Gpa = Math.Round(students.Average(x => x.Grades), 2),
            SocialActivity = Math.Round(students.Average(x => x.SocialActivity), 2),
            AcademicPerformance = Math.Round(students.Average(x => x.AcademicPerformance), 2),
        };
        var student = students
            .FirstOrDefault(x => x.Id == id);
        if (student is null)
            return null;

        var output = predictionEnginePool.Predict(student.ToModelInput());

        var predictedResult = new StudentPredictionResult
        {
            Expelled = output.PredictedLabel,
            Score = output.Score,
            StudentInfo = student,
            Avg = avg
        };

        var llmResponse = await openAIService.AnalyzeStudentAsync(predictedResult);
        if (llmResponse is not null)
            predictedResult.Analize = llmResponse;
        return predictedResult;
    }
}