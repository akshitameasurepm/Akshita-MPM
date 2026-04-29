namespace securityservice.Application.Interfaces
{
    public interface ITenantService
    {
        int GetTenantId();
        int SiteId { get; set; }
        void SetTenant(string tenantId);
    }
}
