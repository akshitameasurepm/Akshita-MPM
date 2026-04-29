using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Reflection;
using System.Text;

namespace patientservice.Domain.Entities
{
    public class Patient :IDbItem
    {
        public int SiteId { get; set; }
        // ── Identity ────────────────────────────────────────────────
        public int PatientId { get; set; }
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string? MiddleName { get; set; }
        public string? Prefix { get; set; }
        public string? Suffix { get; set; }
        // ── Demographics ─────────────────────────────────────────────
        public DateTime? DOB { get; set; }
        public int Gender { get; set; }
        public virtual Gender PatientGender { get; set; } = null!;

        // ── Contact ──────────────────────────────────────────────────
        public string? Email { get; set; }
        public string? AdditionalEmail { get; set; }

        // ── Status ───────────────────────────────────────────────────
        public bool? IsActive { get; set; }
        public int? StatusId { get; set; }
        public DateTime? ActiveFrom { get; set; }
        public DateTime? ActiveTo { get; set; }

        // ── Preferences & Settings ────────────────────────────────────
        public string? Color { get; set; }
        public string? AdditionalNotes { get; set; }
        public string? ImageFileUrl { get; set; }
        public string? ExternalSoftwareId { get; set; }
        public string? WalletId { get; set; }
        public bool? EnableClientSMS { get; set; }
        public bool? DoNotSendSms { get; set; }
        public bool IsInternalClient { get; set; }
        public bool IsSoapNoteDownload { get; set; }
        public bool IsVBMAPPEnabled { get; set; }
        public int? DocId { get; set; }

        public DateTime CreateDate { get; set; }
        public DateTime? UpdateDate { get; set; }
        public int CreatedBy { get; set; }
        public int? UpdatedBy { get; set; }

        // ── Navigation ────────────────────────────────────────────────
        // No constructor init — let EF Core manage this
        public virtual Guarantor? PatientGuarantor { get; set; }
        public virtual Tag? PatientTag { get; set; }
        public virtual PatientKPIProperties? KPIProperties { get; set; }

        //public virtual ICollection<Auth> PatientAuth { get; set; }
        //    = new HashSet<Auth>();

        //public virtual ICollection<ClientCommunication> PatientClientCommunication { get; set; }
        //    = new HashSet<ClientCommunication>();

        //public virtual ICollection<Location> PatientLocation { get; set; }
        //    = new HashSet<Location>();

        //public virtual ICollection<ClientDocuments> PatientClientDocuments { get; set; }
        //    = new HashSet<ClientDocuments>();

        //public virtual ICollection<ClientRestrictedDocuments> PatientClientRestrictedDocuments { get; set; }
        //    = new HashSet<ClientRestrictedDocuments>();

        //public virtual ICollection<ClientCustomPropertyValues> CustomPropertyRules { get; set; }
        //    = new HashSet<ClientCustomPropertyValues>();

        //public virtual ICollection<ClientIntakeCustomPropertyValues> IntakeCustomPropertyRules { get; set; }
        //    = new HashSet<ClientIntakeCustomPropertyValues>();

        public virtual List<PatientLanguageMapping> PatientLanguageMapping { get; set; }
            = new();

        public virtual List<PatientZoneMapping> PatientZoneMapping { get; set; }
            = new();

        public virtual List<PatientNotificationSupervisorMapping> PatientNotificationSupervisorMapping { get; set; }
            = new();
    }
}
