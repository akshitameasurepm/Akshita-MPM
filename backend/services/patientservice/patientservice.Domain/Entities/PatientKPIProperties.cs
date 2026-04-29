using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace patientservice.Domain.Entities
{
    public class PatientKPIProperties : IDbItem
    {
        public PatientKPIProperties()
        {
        }
        [Key]
        public int PatientKPIPropertyId { get; set; }
        public int PatientId { get; set; }
        public int? HomeSupervisorId1 { get; set; }
        public int? HomeSupervisorId2 { get; set; }
        public int? SchoolSupervisorId1 { get; set; }
        public int? SchoolSupervisorId2 { set; get; }
        public DateTime CreateDate { get; set; }
        public DateTime? UpdateDate { get; set; }
        public int CreatedBy { get; set; }
        public int? UpdatedBy { get; set; }

    }
}
