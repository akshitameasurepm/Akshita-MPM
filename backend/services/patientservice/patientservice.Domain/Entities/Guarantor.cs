using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Domain.Entities
{
    public class Guarantor : IDbItem
    {
        public Guarantor()
        {
            GuarantorGender = new Gender();
        }

        public int GuarantorId { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }

        public string Address1 { get; set; }
        public string Address2 { get; set; }

        public string Address3 { get; set; }
        public string City { get; set; }
        public string ZipCode { get; set; }
        public string Phone { get; set; }
        public string AltPhone { get; set; }
        public DateTime? ActiveTo { get; set; }
        public DateTime? ActiveFrom { get; set; }

        public string Notes { get; set; }
        public int? StateId { get; set; }

        // public MPM.Architecture.Shared.DataAccess.Location.Models.Location  GuarantorLocation { get; set; }
        public DateTime? DOB { get; set; }
        public int? Gender { get; set; }

        // public int GenderId { get; set; }

        public bool? IsDefaultLocation { get; set; }
        public int? PlaceOfService { get; set; }
        public bool? Active { get; set; }
        public string Name { get; set; }

        public Gender GuarantorGender { get; set; }
        public string Email { get; set; }

        public string GroupNumber { get; set; }

        public bool? UseforBilling { get; set; }
        public bool? IsPrimaryContact { get; set; }
        public bool? IsClientInfo { get; set; }
        public DateTime CreateDate { get; set; }
        public DateTime? UpdateDate { get; set; }
        public int CreatedBy { get; set; }
        public int? UpdatedBy { get; set; }
        public int PatientId { get; set; }
        public Patient Patient { get; set; }

        public State GuarantorState { get; set; }
        public string Relationship { get; set; }
        public int? RelationshipId { get; set; }
        public int? CountryCodeId { get; set; }

        public bool? IsSMSEnabled { get; set; }
    }
}
