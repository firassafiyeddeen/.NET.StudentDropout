using Microsoft.ML.Data;

namespace WebApp1.Models;

public class StudentPrediction
{
    [ColumnName("PredictedLabel")] public string Expelled { get; init; }

    public float[] Score { get; set; }
}