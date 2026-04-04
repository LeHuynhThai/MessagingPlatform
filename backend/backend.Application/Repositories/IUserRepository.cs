namespace backend.Application.Repositories;

using backend.Application.DTOs;
using System.Threading;
using System.Threading.Tasks;

public interface IUserRepository
{
    Task<UserDto?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
}
