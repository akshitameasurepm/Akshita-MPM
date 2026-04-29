using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using patientservice.Application.Interfaces;
using patientservice.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Infrastructure.Persistence
{
    public class PatientDbContext : BaseDbContext
    {
        private readonly ILogger<PatientDbContext> _logger;
        public PatientDbContext(ILogger<PatientDbContext> logger, DbContextOptions options, ITenantService tenantService) : base(logger, options, tenantService)
        {
            _logger = logger;
        }

        public DbSet<PatientNotificationSupervisorMapping> PatientNotificationSupervisorMapping { get; set; }
        public DbSet<PatientZoneMapping> PatientZoneMapping { get; set; }
        public DbSet<PatientLanguageMapping> PatientLanguageMapping { get; set; }
        public DbSet<Patient> Patient { get; set; }

    }
}
