using Microsoft.Extensions.Options;
using Newtonsoft.Json;
using System.Net.Http.Headers;
using System.Text;
using System.Text.RegularExpressions;
using WebApp1.Models;
using WebApp1.Services.Interfaces;

namespace WebApp1.Services;

public class OpenAIService : IOpenAIService
{
    private readonly HttpClient _httpClient;
    private readonly OpenAISettings _settings;

    public OpenAIService(HttpClient httpClient, IOptions<OpenAISettings> options)
    {
        _httpClient = httpClient;
        _settings = options.Value;
    }

    public async Task<LLMResponse> AnalyzeStudentAsync(StudentPredictionResult student)
    {
        try
        {
            var json = JsonConvert.SerializeObject(student);
            var fullPrompt = "Analyze the following student data and provide recommendations for improvement. Give recommendations for students to avoid being expelled as recognized in the section\r\n\"expelled\": \"No\" or \"YES\",\r\n    \"score\": [\r\n        0.8633326,\r\n        0.1366674\r\n    ], but don't show any system scores, you can convert it to a percentages like \" 10.10%\" \r\nMake a recommendation based on the average data in a json structure \r\n{\r\n\"analyzedText\":\"\" -- description of a problem \r\n\"recommendations\":\r\n[\r\n{\r\n\"title\":\"\"--title of recommendation\r\n\"description\":\"\" -- short suggestions\r\n\"icon\": \"\" -- some name icon form tailwind CSS starting with 'fa-...'\r\n},...\r\n]\r\n} Here is input JSON:" + json;

            var request = new
            {
                model = "gpt-4",
                messages = new[]
                {
                new { role = "user", content = fullPrompt }
            },
                temperature = 0.7
            };

            _httpClient.DefaultRequestHeaders.Authorization =
                new AuthenticationHeaderValue("Bearer", _settings.ApiKey);

            var content = new StringContent(JsonConvert.SerializeObject(request), Encoding.UTF8, "application/json");
            var response = await _httpClient.PostAsync("https://api.openai.com/v1/chat/completions", content);

            if (!response.IsSuccessStatusCode)
                throw new Exception($"OpenAI API error: {response.StatusCode}");

            var responseString = await response.Content.ReadAsStringAsync();
            dynamic jsonResponse = JsonConvert.DeserializeObject(responseString);
            string reply = jsonResponse.choices[0].message.content;
            var extractedJson = Regex.Match(reply, @"\{(?:[^{}]|(?<open>\{)|(?<-open>\}))*\}(?(open)(?!))").Value;
            var llmResponse = JsonConvert.DeserializeObject<LLMResponse>(extractedJson);
            return llmResponse;
        }
        catch (Exception ex)
        {
            return new LLMResponse
            {
                analyzedText = " Sorry right now we cant analize it",
                recommendations = []
            };
        }
    }
}