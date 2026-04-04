namespace backend.Application.DTOs;

// DTO trả về cho client sau khi đăng ký / đăng nhập thành công
public class AuthResponse
{
    // JWT access token (ngắn hạn, gửi kèm trong Authorization header)
    public string AccessToken { get; set; } = string.Empty;

    // Thời điểm hết hạn của access token (UTC)
    public DateTime ExpiresAt { get; set; }

    // Thông tin cơ bản của user (tiện cho UI)
    public int UserId { get; set; }
    public string Username { get; set; } = string.Empty;
    public string? DisplayName { get; set; }
}
