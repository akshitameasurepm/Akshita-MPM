using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Text;

namespace securityservice.Domain
{
    public class ApplicationUser : IdentityUser
    {
        public int UserTypeId { get; set; }
        public int SiteId { get; set; }
    }
}
