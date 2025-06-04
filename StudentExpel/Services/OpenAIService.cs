using Microsoft.Extensions.Options;
using Newtonsoft.Json;
using OpenAI.Assistants;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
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
            var fullPrompt = "Analyze the student data below and provide detailed recommendations for improvement.\r\n\r\nSpecifically:\r\n- Determine if a student is at risk of being droupout \r\n- Consider the score array (e.g., [0.8633326, 0.1366674]) and convert values into readable percentages like \"86.33%\".\r\n- Base recommendations on average trends across all fields in the data.\r\n\r\nDo not show raw scores or system-level details.\r\n\r\nReturn ONLY a valid JSON object in the following format:\r\n\r\n{\r\n  \"analyzedText\": \"...\" // a clear summary of student risk and overall issues,\r\n  \"recommendations\": [\r\n    {\r\n      \"title\": \"...\", // short actionable title\r\n      \"description\": \"...\", // short recommendation\r\n      \"icon\": \"fa-...\" // use a suitable icon name from Tailwind CSS Font Awesome set\r\n    },\r\n    ...\r\n  ]\r\n}\r\n\r\nHere is the input JSON:\r\n" + json;

            _httpClient.DefaultRequestHeaders.Authorization =
                new AuthenticationHeaderValue("Bearer", _settings.ApiKey);
            _httpClient.DefaultRequestHeaders.Add("OpenAI-Beta", "assistants=v2");

            var threadId = await CreateThreadAsync(_httpClient);
            Console.WriteLine($"✅ Thread created: {threadId}");

            await AddMessageAsync(_httpClient, threadId, fullPrompt);
            Console.WriteLine("✅ Message added");

            var runId = await RunAssistantAsync(_httpClient, threadId);
            Console.WriteLine($"✅ Assistant run started: {runId}");

            await WaitForRunCompletionAsync(_httpClient, threadId, runId);

            var response = await GetLatestAssistantMessageAsync(_httpClient, threadId);
            Console.WriteLine("🤖 Assistant Response:");
            Console.WriteLine(response);

            await DeleteThreadAsync(_httpClient, threadId);
            Console.WriteLine($"🗑️ Thread deleted: {threadId}");
            var extractedJson = Regex.Match(response, @"\{(?:[^{}]|(?<open>\{)|(?<-open>\}))*\}(?(open)(?!))").Value;
            var llmResponse = JsonConvert.DeserializeObject<LLMResponse>(extractedJson);
            llmResponse.analyzedText = llmResponse.analyzedText.Replace("Expelled", "Dropping out");
            llmResponse.analyzedText = llmResponse.analyzedText.Replace("expelled", "Dropping out");
            return llmResponse;
        }
        catch (Exception ex)
        {
            return new LLMResponse
            {
                analyzedText = " Sorry right now we can't analize it",
                recommendations = []
            };
        }
    }

    private async Task<string> CreateThreadAsync(HttpClient client)
    {
        var response = await client.PostAsync("https://api.openai.com/v1/threads", null);
        response.EnsureSuccessStatusCode();
        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        return json.GetProperty("id").GetString()!;
    }

    private async Task AddMessageAsync(HttpClient client, string threadId, string content)
    {
        var payload = new { role = "user", content };
        var response = await client.PostAsJsonAsync($"https://api.openai.com/v1/threads/{threadId}/messages", payload);
        response.EnsureSuccessStatusCode();
    }

    private async Task<string> RunAssistantAsync(HttpClient client, string threadId)
    {
        var payload = new { assistant_id = _settings.AssistantId };
        var response = await client.PostAsJsonAsync($"https://api.openai.com/v1/threads/{threadId}/runs", payload);
        response.EnsureSuccessStatusCode();
        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        return json.GetProperty("id").GetString()!;
    }

    private async Task WaitForRunCompletionAsync(HttpClient client, string threadId, string runId)
    {
        while (true)
        {
            var response = await client.GetAsync($"https://api.openai.com/v1/threads/{threadId}/runs/{runId}");
            response.EnsureSuccessStatusCode();
            var json = await response.Content.ReadFromJsonAsync<JsonElement>();
            var status = json.GetProperty("status").GetString();

            if (status == "completed") return;
            if (status == "failed" || status == "cancelled") throw new Exception($"Run failed with status: {status}");

            await Task.Delay(1000);
        }
    }

    private async Task<string> GetLatestAssistantMessageAsync(HttpClient client, string threadId)
    {
        var response = await client.GetAsync($"https://api.openai.com/v1/threads/{threadId}/messages");
        response.EnsureSuccessStatusCode();
        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        var messages = json.GetProperty("data").EnumerateArray();

        foreach (var msg in messages)
        {
            if (msg.GetProperty("role").GetString() == "assistant")
            {
                var contentArr = msg.GetProperty("content").EnumerateArray();
                foreach (var item in contentArr)
                {
                    var value = item.GetProperty("text").GetProperty("value").GetString();
                    return value ?? "[No content found]";
                }
            }
        }

        return "[No assistant response found]";
    }

    private async Task DeleteThreadAsync(HttpClient client, string threadId)
    {
        var response = await client.DeleteAsync($"https://api.openai.com/v1/threads/{threadId}");
        response.EnsureSuccessStatusCode();
    }

    //public async Task<LLMResponse> AnalyzeStudentAsync(StudentPredictionResult student)
    //{
    //    try
    //    {
    //        var json = JsonConvert.SerializeObject(student);
    //        var fullPrompt = "Analyze the following student data and provide actionable recommendations for improvement.\r\n\r\nSpecifically:\r\n- Determine if a student is at risk of being droupout (based on: \"expelled\": \"YES\" or \"No\").\r\n- Consider the score array (e.g., [0.8633326, 0.1366674]) and convert values into readable percentages like \"86.33%\".\r\n- Base recommendations on average trends across all fields in the data.\r\n\r\nDo not show raw scores or system-level details.\r\n\r\nReturn ONLY a valid JSON object in the following format:\r\n\r\n{\r\n  \"analyzedText\": \"...\" // a clear summary of student risk and overall issues,\r\n  \"recommendations\": [\r\n    {\r\n      \"title\": \"...\", // short actionable title\r\n      \"description\": \"...\", // short recommendation\r\n      \"icon\": \"fa-...\" // use a suitable icon name from Tailwind CSS Font Awesome set\r\n    },\r\n    ...\r\n  ]\r\n}\r\n\r\nHere is the input JSON:\r\n" + json;
    //        var request = new
    //        {
    //            model = "gpt-4.1-nano",
    //            messages = new[]
    //            {
    //                new { role = "system", content = "You are a helpful assistant.The word expel should never be used, its always about drop-out rate or probability or whatever, but never expel. Always reply **only** with valid JSON in the specified format. Do not include explanations or extra text." },
    //                new { role = "user", content = fullPrompt }
    //},
    //            temperature = 0.7
    //        };


    //        _httpClient.DefaultRequestHeaders.Authorization =
    //            new AuthenticationHeaderValue("Bearer", _settings.ApiKey);

    //        var content = new StringContent(JsonConvert.SerializeObject(request), Encoding.UTF8, "application/json");
    //        var response = await _httpClient.PostAsync("https://api.openai.com/v1/chat/completions", content);

    //        if (!response.IsSuccessStatusCode)
    //            throw new Exception($"OpenAI API error: {response.StatusCode}");

    //        var responseString = await response.Content.ReadAsStringAsync();
    //        dynamic jsonResponse = JsonConvert.DeserializeObject(responseString);
    //        string reply = jsonResponse.choices[0].message.content;
    //        var extractedJson = Regex.Match(reply, @"\{(?:[^{}]|(?<open>\{)|(?<-open>\}))*\}(?(open)(?!))").Value;
    //        var llmResponse = JsonConvert.DeserializeObject<LLMResponse>(extractedJson);
    //        return llmResponse;
    //    }
    //    catch (Exception ex)
    //    {
    //        return new LLMResponse
    //        {
    //            analyzedText = " Sorry right now we cant analize it",
    //            recommendations = []
    //        };
    //    }
    //}
}