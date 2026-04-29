using System;
using System.Collections.Generic;
using System.Text;

namespace securityservice.Application.Interfaces
{
    public interface ITenantService
    {
        int GetTenantId();
        int SiteId { get; set; }
            void SetTenant(string tenantId);
    }
}
