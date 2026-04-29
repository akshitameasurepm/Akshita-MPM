using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Application.DTOs
{
    public class PatientRequest
    {
        public int SiteId { get; set; }
        public bool? IsInternalClient { get; set; }
        public int? StatusId { get; set; }
        public string? ZoneIds { get; set; }
        public int? EmployeeId { get; set; }
        public bool TeamOnly { get; set; }

        // Pagination (important for React)
        public int PageNumber { get; set; } = 1;
        public int PageSize { get; set; } = 10;
    }
}
