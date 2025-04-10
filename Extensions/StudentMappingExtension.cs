using WebApp1.Helpers;
using WebApp1.Models;

namespace WebApp1.Extensions;

public static class StudentMappingExtension
{
    public static StudentPredictionResult MapToPredictionResult(this Student student)
    {
        var prediction = PredictionHelper.Predict(student);

        return new StudentPredictionResult
        {
            Expelled = prediction.Expelled,
            Score = MapScoreToString(prediction.Expelled,
                prediction.Score.OrderByDescending(x => x).ToArray()),
            FirstName = student.FirstName,
            LastName = student.LastName,
            DateOfBirth = student.DateOfBirth
        };

        string[] MapScoreToString(string expelled, float[] score)
        {
            var anotherOption = expelled.Equals("Dropout") ? "Graduate" : "Dropout";
            return new[]
            {
                $"{expelled} {score[0]:P2}",
                $"{anotherOption} {score[1]:P2}",
                $"Error {score[2]:P2}"
            };
        }
    }
}