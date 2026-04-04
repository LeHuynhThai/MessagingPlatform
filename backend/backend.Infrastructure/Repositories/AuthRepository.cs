namespace backend.Infrastructure.Repositories;

using backend.Application.DTOs;
using backend.Application.Repositories;
using backend.Infrastructure.Persistence;
using Dapper;
using System.Data.Common;

// Implementation of IAuthRepository using Dapper + SQL Server
// Adheres to: parameterized queries to prevent SQL injection
// async/await throughout to avoid blocking the thread pool
public class AuthRepository : IAuthRepository
{
    private readonly IDbConnectionFactory _factory;

    public AuthRepository(IDbConnectionFactory factory) => _factory = factory;

    // Find user by username or email — used for login
    public async Task<AuthUserRecord?> GetByUsernameOrEmailAsync(
        string usernameOrEmail, CancellationToken cancellationToken = default)
    {
        using var conn = _factory.CreateConnection();
        await ((DbConnection)conn).OpenAsync(cancellationToken);

        // Only select necessary columns (avoid SELECT *)
        const string sql = """
            SELECT Id, Username, Email, PasswordHash, DisplayName
            FROM messaging.Users
            WHERE Username = @Value OR Email = @Value
            """;

        return await conn.QuerySingleOrDefaultAsync<AuthUserRecord>(
            sql, new { Value = usernameOrEmail });
    }

    // Create a new user, return the inserted Id
    public async Task<int> CreateUserAsync(
        UserCreateModel model, CancellationToken cancellationToken = default)
    {
        using var conn = _factory.CreateConnection();
        await ((DbConnection)conn).OpenAsync(cancellationToken);

        // SCOPE_IDENTITY() returns the Id of the newly inserted row
        const string sql = """
            INSERT INTO messaging.Users (Username, Email, PasswordHash, DisplayName)
            VALUES (@Username, @Email, @PasswordHash, @DisplayName);
            SELECT CAST(SCOPE_IDENTITY() AS INT);
            """;

        return await conn.ExecuteScalarAsync<int>(sql, new
        {
            model.Username,
            model.Email,
            model.PasswordHash,
            model.DisplayName
        });
    }

    // Check if username already exists
    public async Task<bool> UsernameExistsAsync(
        string username, CancellationToken cancellationToken = default)
    {
        using var conn = _factory.CreateConnection();
        await ((DbConnection)conn).OpenAsync(cancellationToken);

        const string sql = "SELECT COUNT(1) FROM messaging.Users WHERE Username = @Username";
        var count = await conn.ExecuteScalarAsync<int>(sql, new { Username = username });
        return count > 0;
    }

    // Check if email already exists
    public async Task<bool> EmailExistsAsync(
        string email, CancellationToken cancellationToken = default)
    {
        using var conn = _factory.CreateConnection();
        await ((DbConnection)conn).OpenAsync(cancellationToken);

        const string sql = "SELECT COUNT(1) FROM messaging.Users WHERE Email = @Email";
        var count = await conn.ExecuteScalarAsync<int>(sql, new { Email = email });
        return count > 0;
    }
}
