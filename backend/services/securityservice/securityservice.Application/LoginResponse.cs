using System;
using System.Collections.Generic;
using System.Text;

namespace securityservice.Application
{
    public class LoginResponse
    {
        public bool IsSuccess { get; set; }
        public string Token { get; set; }

        public int UserTypeId { get; set; }
        public int SiteId { get; set; }

        public bool IsTwoFactorEnabled { get; set; }

        public string SiteName { get; set; }
        public string Phone { get; set; }
        public int EmployeeId { get; set; }
        public string CountryCode { get; set; }
    }
}
