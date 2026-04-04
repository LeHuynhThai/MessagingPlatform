namespace backend.Infrastructure.Persistence;

using System;
using System.Data;
using Microsoft.Data.SqlClient;

public class SqlConnectionFactory : IDbConnectionFactory
{
    private readonly string _connectionString;
    public SqlConnectionFactory(string connectionString)
    {
        _connectionString = connectionString ?? throw new ArgumentNullException(nameof(connectionString));
    }

    public IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}
