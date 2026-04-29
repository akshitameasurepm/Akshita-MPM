using Microsoft.AspNetCore.Http;
using securityservice.Application.Interfaces;
using System;
using System.Collections.Generic;
using System.Text;

namespace securityservice.Infrastructure.Services
{
    public class TenantService : ITenantService
    {
        private readonly IHttpContextAccessor _httpContextAccessor;

        public int SiteId { get; set; }

        public TenantService(IHttpContextAccessor httpContextAccessor)
        {
            _httpContextAccessor = httpContextAccessor;

            // Extract tenant from header
            var tenantHeader = _httpContextAccessor.HttpContext?.Request.Headers["X-Tenant-Id"].FirstOrDefault();

            if (!string.IsNullOrEmpty(tenantHeader))
            {
                SiteId = int.Parse(tenantHeader);
            }
        }

        public int GetTenantId()
        {
            return SiteId;
        }

        public void SetTenant(string tenantId)
        {
            if (int.TryParse(tenantId, out int parsedTenantId))
            {
                SiteId = parsedTenantId;
            }
        } 
    }
}
