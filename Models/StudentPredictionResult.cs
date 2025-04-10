namespace WebApp1.Models;

public sealed class StudentPredictionResult
{
    public string FirstName { get; init; }

    public string LastName { get; init; }

    public DateTime DateOfBirth { get; init; }

    public string Expelled { get; init; }

    public string[] Score { get; init; }
}