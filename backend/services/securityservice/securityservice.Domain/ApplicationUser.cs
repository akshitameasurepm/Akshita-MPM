using Microsoft.AspNetCore.Identity;

namespace securityservice.Domain
{
    public class ApplicationUser : IdentityUser
    {
        public int UserTypeId { get; set; }
        public int SiteId { get; set; }
    }
}
