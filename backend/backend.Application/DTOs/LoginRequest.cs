namespace backend.Application.DTOs;

// DTO nhận dữ liệu từ client khi đăng nhập
public class LoginRequest
{
    // Có thể là Username hoặc Email
    public string UsernameOrEmail { get; set; } = string.Empty;

    // Mật khẩu plaintext — sẽ được verify với hash trong DB
    public string Password { get; set; } = string.Empty;
}
