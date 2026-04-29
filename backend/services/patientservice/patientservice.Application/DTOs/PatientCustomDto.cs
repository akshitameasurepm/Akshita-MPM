using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Application.DTOs
{
    public class PatientCustomDto
    {
        public int SiteId { get; set; }
        public string Phone { get; set; } = string.Empty;
        public int PatientId { get; set; }
        public bool IsInternalClient { get; set; }
        public string LastName { get; set; } = string.Empty;
        public string MiddleName { get; set; } = string.Empty;
        public string FirstName { get; set; } = string.Empty;
        public string FundingSourceName { get; set; } = string.Empty;
        public string SupervisorName { get; set; } = string.Empty;
        public string CaseManager { get; set; } = string.Empty;
        public string PatientLanguage { get; set; } = string.Empty;
        public string ClientStatus { get; set; } = string.Empty;
        public int StatusId { get; set; }
        public string PatientZone { get; set; } = string.Empty;
        public string ZoneIds { get; set; } = string.Empty; 
        public int EmployeeId { get; set; }
        public string ENClientId
        {
            get
            {
                return BaseDto.Base64Encode(this.PatientId.ToString());
            }
        }
        public string TempPatientId
        {
            get
            {
                return (100050 + this.PatientId).ToString();
            }
        }
        public string Color { get; set; } = string.Empty;
        public bool TeamOnly { get; set; }

        public string PatientZoneList { get; set; } = string.Empty;
        public string FundingSourceNameList { get; set; } = string.Empty;
        public string FuSourceNameList { get; set; } = string.Empty;
        public string PtZoneList { get; set; } = string.Empty;
        public int SequenceNumber { get; set; }
    }
}
