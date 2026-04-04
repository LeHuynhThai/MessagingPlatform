namespace backend.Infrastructure.Repositories;

using backend.Application.DTOs;
using backend.Application.Repositories;
using backend.Infrastructure.Persistence;
using Dapper;
using System.Data.Common;

public class UserRepository : IUserRepository
{
    private readonly IDbConnectionFactory _factory;
    public UserRepository(IDbConnectionFactory factory) => _factory = factory;

    public async Task<UserDto?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        using var conn = _factory.CreateConnection();
        await ((DbConnection)conn).OpenAsync(cancellationToken);
        const string sql = "SELECT Id, Name FROM [Users] WHERE Id = @Id";
        return await conn.QuerySingleOrDefaultAsync<UserDto>(sql, new { Id = id });
    }
}
