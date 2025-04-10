using WebApp1.Helpers;
using WebApp1.Models;

namespace WebApp1.Extensions;

public static class StudentMappingExtension
{
    public static StudentPredictionResult MapToPredictionResult(this Student student, int index)
    {
        var prediction = PredictionHelper.Predict(student);

        return new StudentPredictionResult
        {
            Id = index,
            Expelled = prediction.Expelled,
            Score = prediction.Score,
            FirstName = student.FirstName,
            LastName = student.LastName,
            DateOfBirth = student.DateOfBirth
        };
    }
}