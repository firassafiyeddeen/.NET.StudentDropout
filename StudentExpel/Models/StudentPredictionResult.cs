using System.Reflection.Metadata.Ecma335;

namespace WebApp1.Models;

public sealed class StudentPredictionResult
{
    public Student StudentInfo { get; set; }
    public string Expelled { get; init; }
    public float[] Score { get; init; }
    public AverageStudent Avg { get; set; }

    public LLMResponse? Analize { get; set; }

}
public sealed class StudentPredictionResultWrapper
{
    public string PredictionString { get; set; }
}

public class LLMResponse
{
    public string analyzedText { get; set; }
    public LLMRecomendation[] recommendations { get; set; }
}

public class LLMRecomendation
{
    public string title { get; set; }
    public string description { get; set; }
    public string icon { get; set; }
}

public class AverageStudent
{
    public double AcademicSatisfaction { get; set; }
    public double UniversitySupport { get; set; }
    public double FamilyIncome { get; set; }
    public double Attendance { get; set; }
    public double SocialActivity { get; set; }
    public double AcademicPerformance { get; set; }

}