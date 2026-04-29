using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace patientservice.Domain.Entities
{
    public class Gender : IDbItem
    {

        [Key]
        public int GenderID { get; set; }
        public string GenderType { get; set; }
        public DateTime CreateDate { get; set; }
        public DateTime? UpdateDate { get; set; }
        public int CreatedBy { get; set; }
        public int? UpdatedBy { get; set; }
    }
}
