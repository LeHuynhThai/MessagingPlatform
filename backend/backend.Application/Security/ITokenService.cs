namespace backend.Application.Security;

using backend.Application.DTOs;

// Port: contract for generating JWT token
// Implementation in backend.Infrastructure
public interface ITokenService
{
    // Create JWT access token from user information
    // Returns AuthResponse containing token, expiry, and basic user information
    AuthResponse CreateToken(int userId, string username, string? displayName);
}
