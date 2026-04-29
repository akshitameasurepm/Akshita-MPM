using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace patientservice.Domain.Entities
{
    public class ClientIntakeCustomPropertyValues : IDbItem
    {
        public ClientIntakeCustomPropertyValues()
        {

        }
        [Key]
        public int ClientCustomPropertyValuesId { get; set; }
        public int CustomPropertyRulesId { get; set; }
        public ClientInTakeCustomPropertyRules Rule { get; set; }
        public int PatientId { get; set; }
        public string Values { get; set; }
        public bool bValue { get; set; }
        public DateTime CreateDate { get; set; }
        public DateTime? UpdateDate { get; set; }
        public int CreatedBy { get; set; }
        public int? UpdatedBy { get; set; }
        public DateTime? DateValue { get; set; }
        public int ClientInTakeFormId { get; set; }

        public int? HCPDocId { get; set; }
        public string DocPath { get; set; }

    }
}
