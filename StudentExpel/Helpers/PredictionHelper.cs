using Microsoft.ML;
using WebApp1.Models;

namespace WebApp1.Helpers;

public static class PredictionHelper
{
    private const string ModelPath = "student_model.zip";
    private static readonly PredictionEngine<Student, StudentPrediction> Predictor;

    static PredictionHelper()
    {
        var mlContext = new MLContext();
        var model = mlContext.Model.Load(ModelPath, out _);
        Predictor = mlContext.Model.CreatePredictionEngine<Student, StudentPrediction>(model);
    }

    public static StudentPrediction Predict(Student student)
    {
        var prediction = Predictor.Predict(student);

        return prediction;
    }
}