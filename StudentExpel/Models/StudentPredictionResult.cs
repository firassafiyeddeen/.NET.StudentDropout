namespace WebApp1.Models;

public sealed class StudentPredictionResult
{
    public Student StudentInfo { get; set; }
    public string Expelled { get; init; }

    public float[] Score { get; init; }
    public AverageStudent Avg { get; set; }

}

public class AverageStudent
{
    public double Gpa { get; set; }
    public double ExtraCurricular { get; set; }
    public double FamilyIncome { get; set; }
    public double Attendance { get; set; }
    public double MentalHealth { get; set; }
    public double DistanceFromCampus { get; set; }

}