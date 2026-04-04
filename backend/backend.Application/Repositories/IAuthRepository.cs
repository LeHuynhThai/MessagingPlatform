namespace backend.Application.Repositories;

using backend.Application.DTOs;

// Port: contract for authentication-related data access operations
// Implementation in backend.Infrastructure
public interface IAuthRepository
{
    Task<AuthUserRecord?> GetByUsernameOrEmailAsync(string usernameOrEmail, CancellationToken cancellationToken = default);
    Task<int> CreateUserAsync(UserCreateModel model, CancellationToken cancellationToken = default);
    Task<bool> UsernameExistsAsync(string username, CancellationToken cancellationToken = default);
    Task<bool> EmailExistsAsync(string email, CancellationToken cancellationToken = default);
}

public record AuthUserRecord(int Id, string Username, string? Email, string PasswordHash, string? DisplayName);
