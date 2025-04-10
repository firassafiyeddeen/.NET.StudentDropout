namespace WebApp1.Models;

public sealed class StudentPredictionResult
{
    public int Id { get; init; }
    
    public string FirstName { get; init; }

    public string LastName { get; init; }

    public DateTime DateOfBirth { get; init; }

    public string Expelled { get; init; }

    public float[] Score { get; init; }
}