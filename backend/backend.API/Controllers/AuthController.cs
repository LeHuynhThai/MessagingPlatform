namespace backend.API.Controllers;

using backend.Application.DTOs;
using backend.Application.Repositories;
using backend.Application.Security;
using Microsoft.AspNetCore.Mvc;
using BCrypt.Net;

// Controller for handling registration and login
// Route prefix: /api/auth
[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthRepository _authRepo;
    private readonly ITokenService _tokenService;

    public AuthController(IAuthRepository authRepo, ITokenService tokenService)
    {
        _authRepo = authRepo;
        _tokenService = tokenService;
    }

    // POST /api/auth/register
    // Register a new user
    [HttpPost("register")]
    public async Task<IActionResult> Register(
        [FromBody] RegisterRequest request,
        CancellationToken cancellationToken)
    {
        // Basic validation
        if (string.IsNullOrWhiteSpace(request.Username) || string.IsNullOrWhiteSpace(request.Password))
            return BadRequest(new { message = "Username and password are required." });

        if (request.Password.Length < 8)
            return BadRequest(new { message = "Password must be at least 8 characters." });

        // Check if username already exists
        if (await _authRepo.UsernameExistsAsync(request.Username, cancellationToken))
            return Conflict(new { message = "Username already taken." });

        // Check if email already exists (if provided)
        if (!string.IsNullOrWhiteSpace(request.Email)
            && await _authRepo.EmailExistsAsync(request.Email, cancellationToken))
            return Conflict(new { message = "Email already in use." });

        // Hash password using BCrypt before storing — cost factor 12 is reasonable
        var passwordHash = BCrypt.HashPassword(request.Password, workFactor: 12);

        var model = new UserCreateModel
        {
            Username = request.Username,
            Email = string.IsNullOrWhiteSpace(request.Email) ? null : request.Email,
            PasswordHash = passwordHash,
            DisplayName = request.DisplayName,
        };

        var newUserId = await _authRepo.CreateUserAsync(model, cancellationToken);

        // Return token immediately after registration (convenient UX)
        var response = _tokenService.CreateToken(newUserId, request.Username, request.DisplayName);

        return StatusCode(StatusCodes.Status201Created, response);
    }

    // POST /api/auth/login
    // Login using username or email + password
    [HttpPost("login")]
    public async Task<IActionResult> Login(
        [FromBody] LoginRequest request,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.UsernameOrEmail) || string.IsNullOrWhiteSpace(request.Password))
            return BadRequest(new { message = "UsernameOrEmail and password are required." });

        // Find user by username or email
        var user = await _authRepo.GetByUsernameOrEmailAsync(request.UsernameOrEmail, cancellationToken);

        // Use a generic error message — avoid revealing "username does not exist" or "password is incorrect"
        if (user is null || !BCrypt.Verify(request.Password, user.PasswordHash))
            return Unauthorized(new { message = "Invalid credentials." });

        var response = _tokenService.CreateToken(user.Id, user.Username, user.DisplayName);

        return Ok(response);
    }
}
