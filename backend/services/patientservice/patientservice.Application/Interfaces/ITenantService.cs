using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Application.Interfaces
{
    public interface ITenantService
    {
        int GetTenantId();
        int SiteId { get; set; }
        void SetTenant(string tenantId);
    }
}
