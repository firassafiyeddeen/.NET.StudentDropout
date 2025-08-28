using Microsoft.Extensions.ML;
using WebApp1;
using WebApp1.Handlers;
using WebApp1.Services;
using WebApp1.Services.Interfaces;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddMemoryCache();
builder.Services.AddServices(builder.Configuration);
builder.Services.AddPredictionEnginePool<MLStudentExpelModel.ModelInput, MLStudentExpelModel.ModelOutput>()
    .FromFile("MLStudentExpelModel.mlnet");
builder.Services.Configure<OpenAISettings>(
    builder.Configuration.GetSection("OpenAI"));

builder.Services.AddHttpClient<IOpenAIService, OpenAIService>();
var app = builder.Build();

app.UseCors("AllowAll");

if (!app.Environment.IsDevelopment()) app.UseHsts();

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();
app.UseMiddleware<GlobalExceptionHandler>();
app.MapGroup("/api")
    .MapMlEndpoints();

app.MapFallbackToFile("/index.html");

app.UseSwagger();
app.UseSwaggerUI();

app.Run();