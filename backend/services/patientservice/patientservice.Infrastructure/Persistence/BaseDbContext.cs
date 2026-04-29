using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using patientservice.Application.Interfaces;
using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Infrastructure.Persistence
{
    public class BaseDbContext : DbContext
    {
        private readonly ILogger Logger;
        private readonly ITenantService TenantService;
        public BaseDbContext(ILogger logger, DbContextOptions options, ITenantService tenantService) : base(options)
        {
            Logger = logger;
            TenantService = tenantService;
        }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
           // modelBuilder.SetQueryFilterOnAllEntities<ITenantItem>(e => e.SiteId == TenantService.GetTenantId());
        }
        public override Task<int> SaveChangesAsync(bool acceptAllChangesOnSuccess, CancellationToken cancellationToken = default)
        {
            foreach (var item in this?.ChangeTracker?.Entries())
            {
                if (item != null && item?.Entity != null)
                {
                    var model = item.Entity as IDbItem;
                    if (model != null)
                    {
                        var currentTimeStamp = DateTime.UtcNow;
                        if (item.State == EntityState.Added)
                        {
                            if (model.CreateDate == null || model.CreateDate == DateTime.MinValue)
                            {
                                model.CreateDate = currentTimeStamp;
                            }
                            model.UpdateDate = null;
                            model.UpdatedBy = null;
                        }
                        if (item.State == EntityState.Modified)
                        {
                            if (model.UpdateDate == null || model.UpdateDate == DateTime.MinValue)
                            {
                                model.UpdateDate = currentTimeStamp;
                            }
                        }
                    }
                }
            }
            return base.SaveChangesAsync(acceptAllChangesOnSuccess, cancellationToken);
        }
    }
}
