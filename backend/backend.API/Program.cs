using backend.Application.Repositories;
using backend.Application.Security;
using backend.Infrastructure.Persistence;
using backend.Infrastructure.Repositories;
using backend.Infrastructure.Security;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// -------------------------------------------------------
// CORS — allow Vite dev server and production origin
// -------------------------------------------------------
var allowedOrigins = builder.Configuration
    .GetSection("Cors:AllowedOrigins")
    .Get<string[]>() ?? ["http://localhost:5173"];

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins(allowedOrigins)
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// -------------------------------------------------------
// OpenAPI / Swagger
// -------------------------------------------------------
builder.Services.AddOpenApi();

// -------------------------------------------------------
// Controllers
// -------------------------------------------------------
builder.Services.AddControllers();

// -------------------------------------------------------
// Database: IDbConnectionFactory (Singleton — only stores connection string)
// -------------------------------------------------------
builder.Services.AddSingleton<IDbConnectionFactory>(sp =>
    new SqlConnectionFactory(
        sp.GetRequiredService<IConfiguration>()
          .GetConnectionString("DefaultConnection")
          ?? throw new InvalidOperationException("Missing DefaultConnection")));

// -------------------------------------------------------
// Repositories (Transient — create new instance each time)
// -------------------------------------------------------
builder.Services.AddTransient<IUserRepository, UserRepository>();
builder.Services.AddTransient<IAuthRepository, AuthRepository>();

// -------------------------------------------------------
// Token service (Singleton — no state, only reads config)
// -------------------------------------------------------
builder.Services.AddSingleton<ITokenService, JwtTokenService>();

// -------------------------------------------------------
// JWT Authentication
// -------------------------------------------------------
var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("Jwt:Key is not configured");

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
            ClockSkew = TimeSpan.Zero, // Không cho phép token sống thêm sau expiry
        };
    });

builder.Services.AddAuthorization();

var app = builder.Build();

// -------------------------------------------------------
// HTTP Pipeline
// -------------------------------------------------------
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

// CORS must be before Authentication/Authorization
app.UseCors();

// Authentication/Authorization phải đặt trước MapControllers
app.UseAuthentication();
app.UseAuthorization();

// Map attribute-routed controllers (e.g. AuthController)
app.MapControllers();

app.Run();
