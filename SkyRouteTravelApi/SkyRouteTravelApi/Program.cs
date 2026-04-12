using System.Text.Json;
using System.Text.Json.Serialization;
using SkyRoute.Infrastructure.Providers;
using SkyRoute.Services;
using SkyRouteTravelApi.Middlewares;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers()
    .AddJsonOptions(o =>
    {
        o.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
        o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter(JsonNamingPolicy.CamelCase));
    });

builder.Services.AddCors(opt =>
    opt.AddDefaultPolicy(p =>
        p.WithOrigins("http://localhost:4200")
         .AllowAnyHeader()
         .AllowAnyMethod()));

builder.Services.AddSingleton<AirportService>();
builder.Services.AddSingleton<BookingService>();
builder.Services.AddScoped<FlightSearchService>();
builder.Services.AddScoped<IFlightProvider, GlobalAirProvider>();
builder.Services.AddScoped<IFlightProvider, BudgetWingsProvider>();

var app = builder.Build();

app.UseMiddleware<HttpTransactionHandlerMiddleware>();
app.UseCors();
app.MapControllers();

app.Run();
