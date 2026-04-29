using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace patientservice.Domain.Entities
{
    public class ClientInTakeCustomPropertyRules : IDbItem
    {
       
        [Key]
        public int CustomPropertyRulesId { get; set; }
        public int SiteId { get; set; }
        public Site ParentSite { get; set; }
        public string Name { get; set; }
        public int CustomPropertyTypeId { get; set; }
        //public CustomPropertyType PropertyType { get; set; }
        public string CustomPropertyValues { get; set; }
        public DateTime CreateDate { get; set; }
        public DateTime? UpdateDate { get; set; }
        public int CreatedBy { get; set; }
        public int? UpdatedBy { get; set; }
    }
}
