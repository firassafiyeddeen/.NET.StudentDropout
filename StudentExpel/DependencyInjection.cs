using WebApp1.Services;
using WebApp1.Services.Interfaces;

namespace WebApp1;

public static class DependencyInjection
{
    public static void AddServices(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddEndpointsApiExplorer();

        services.RegisterServices();

        services.ConfigureCors();
    }

    private static void RegisterServices(this IServiceCollection services)
    {
        services.AddScoped<IExpelService, ExpelService>();
        services.AddScoped<IReportService, ReportService>();
    }

    private static void ConfigureCors(this IServiceCollection services)
    {
        services.AddCors(corsBuilder =>
        {
            corsBuilder.AddPolicy("AllowAll", policyBuilder =>
            {
                policyBuilder.AllowAnyOrigin();
                policyBuilder.AllowAnyHeader();
                policyBuilder.AllowAnyMethod();
            });
        });
    }
}