using Microsoft.ML;
using WebApp1.Models;
using static MLStudentExpelModel;

namespace WebApp1.Helpers;

public static class PredictionHelper
{
    private const string ModelPath = "MLStudentExpel.mlnet";
    private static readonly PredictionEngine<ModelInput, ModelOutput> Predictor;

    static PredictionHelper()
    {
        var mlContext = new MLContext();
        var model = mlContext.Model.Load(ModelPath, out _);
        Predictor = mlContext.Model.CreatePredictionEngine<ModelInput, ModelOutput>(model);
    }

    public static ModelOutput Predict(ModelInput student)
    {
        var prediction = Predictor.Predict(student);

        return prediction;
    }
}