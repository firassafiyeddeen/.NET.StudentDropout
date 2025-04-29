using WebApp1.Models;

namespace WebApp1.Services.Interfaces;

public interface IOpenAIService
{
    Task<LLMResponse> AnalyzeStudentAsync(StudentPredictionResult student);
}
