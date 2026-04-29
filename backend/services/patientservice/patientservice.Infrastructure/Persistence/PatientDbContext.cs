using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using patientservice.Application.Interfaces;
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
    }
}
