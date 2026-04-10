namespace backend.Application.DTOs;

public class LoginRequest
{
    public string UsernameOrEmail { get; set; } = string.Empty; // Mật khẩu plaintext — sẽ được verify với hash trong DB
    public string Password { get; set; } = string.Empty;
}
