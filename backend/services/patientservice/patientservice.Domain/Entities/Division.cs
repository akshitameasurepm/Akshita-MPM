using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Domain.Entities
{
    public class Division : IDbItem
    {
        public int DivisionId { get; set; }
        public int CompanyId { get; set; }
        public Company CompanyDetails { get; set; }
        public string DivisionName { get; set; }
        public int DivisionLocId { get; set; }
        public DateTime? ActiveFrom { get; set; }
        public DateTime? ActiveTo { get; set; }
        public DateTime CreateDate { get; set; }
        public DateTime? UpdateDate { get; set; }
        public int CreatedBy { get; set; }
        public int? UpdatedBy { get; set; }
    }
}
