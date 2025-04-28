using WebApp1.Helpers;
using WebApp1.Models;

namespace WebApp1.Extensions;

public static class StudentMappingExtension
{
    public static StudentPredictionResult MapToPredictionResult(this Student student, int index)
    {

        return new StudentPredictionResult
        {
            StudentInfo = student,
        };
    }
}