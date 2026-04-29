using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace patientservice.Domain.Entities
{
    public class PatientLanguageMapping 
    {
        [Key]
        public int PatientLanguageMappingId { get; set; }
        public int PatientId { get; set; }
        public int LanguageID { get; set; }
        public DateTime CreateDate { get; set; }
        public DateTime? UpdateDate { get; set; }
        public int CreatedBy { get; set; }
        public int? UpdatedBy { get; set; }

    }
}
