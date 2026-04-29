using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.IdentityModel.Tokens;
using securityservice.Application;
using securityservice.Application.DTOs;
using securityservice.Application.Interfaces;
using securityservice.Domain;
using System.Data;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace securityservice.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SecurityController : ControllerBase
    {
        private readonly SignInManager<ApplicationUser> _signInManager;
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IConfiguration _config;
        private readonly ISecurityRepository _securityRepository;
        public SecurityController(
    SignInManager<ApplicationUser> signInManager,
    UserManager<ApplicationUser> userManager,
    IConfiguration config,
    ISecurityRepository securityRepository)
        {
            _signInManager = signInManager;
            _userManager = userManager;
            _config = config;
            _securityRepository = securityRepository;
        }



        [HttpPost("login")]
        public async Task<ActionResult<LoginResponse>> Login([FromBody] LoginRequest model)
        {
            var result = await _signInManager.PasswordSignInAsync(
                model.Email,
                model.Password,
                model.RememberMe,
                lockoutOnFailure: false);

            if (!result.Succeeded)
                return Ok(new LoginResponse { IsSuccess = false });

            var user = await _userManager.FindByNameAsync(model.Email);

            if (user == null)
                return Ok(new LoginResponse { IsSuccess = false });

            // 🔴 Your existing validation
            if (_securityRepository.IsUserActive(user.UserName, user.UserTypeId, user.SiteId) <= 0)
                return Ok(new LoginResponse { IsSuccess = false });

            var response = new LoginResponse
            {
                IsSuccess = true,
                UserTypeId = user.UserTypeId,
                SiteId = user.SiteId
            };

            // 🔴 2FA logic (same as your old code)
            if (user.UserTypeId == 1 || user.UserTypeId == 2)
            {
                var twoFactorObject = _securityRepository.CheckTwofactorEnabled(user.UserName, user.SiteId);

                if (twoFactorObject?.Tables?.Count > 0)
                {
                    if (twoFactorObject.Tables[0]?.Rows.Count > 0)
                    {
                        response.IsTwoFactorEnabled =
                            twoFactorObject.Tables[0].Rows[0][0] != DBNull.Value &&
                            Convert.ToBoolean(twoFactorObject.Tables[0].Rows[0][0]);
                    }

                    if (twoFactorObject.Tables.Count > 1 &&
                        twoFactorObject.Tables[1]?.Rows.Count > 0)
                    {
                        var row = twoFactorObject.Tables[1].Rows[0];

                        response.SiteName = Convert.ToString(row[0]);
                        response.Phone = Convert.ToString(row[1]);
                        response.EmployeeId = row[2] != DBNull.Value ? Convert.ToInt32(row[2]) : 0;
                        response.CountryCode = Convert.ToString(row[3]);
                    }
                }
            }

            // 🔐 Generate JWT
            var claims = new[] { new Claim(ClaimTypes.Name, model.Email) };
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]));
            var signIn = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
            var token = new JwtSecurityToken(_config["Jwt:Issuer"], _config["Jwt:Audience"], claims, expires: DateTime.UtcNow.AddDays(1), signingCredentials: signIn);
            response.Token = new JwtSecurityTokenHandler().WriteToken(token);
            return Ok(response);
        }
    }
}
