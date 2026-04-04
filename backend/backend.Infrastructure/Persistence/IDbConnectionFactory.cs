namespace backend.Infrastructure.Persistence;

using System.Data;

public interface IDbConnectionFactory
{
    IDbConnection CreateConnection();
}
