namespace backend.Application.DTOs;

// DTO nhận dữ liệu từ client khi đăng ký tài khoản
public class RegisterRequest
{
    // Tên đăng nhập (bắt buộc, duy nhất trong hệ thống)
    public string Username { get; set; } = string.Empty;

    // Email (tùy chọn, duy nhất nếu có)
    public string? Email { get; set; }

    // Mật khẩu plaintext — sẽ được hash trước khi lưu vào DB
    public string Password { get; set; } = string.Empty;

    // Tên hiển thị (tùy chọn)
    public string? DisplayName { get; set; }
}
