using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace patientservice.Domain.Entities
{
    [Table("Site")]
    public class Site : IDbItem
    {
        public Site()
        {

        }
        public bool IsDateCollectionUsage { get; set; }

        public int SiteId { get; set; }
        public int DivisionId { get; set; }
        [NotMapped]
        public Division DivisionDetails { get; set; }
        public string Name { get; set; }
        public int? LocationId { get; set; }
        //[NotMapped]
        //[ForeignKey("LocationId")]
        //public Location location { get; set; }
        public DateTime? ActiveFrom { get; set; }
        public DateTime? ActiveTo { get; set; }
        public string EmailId { get; set; }
        public string SiteContactName { get; set; }
        public string EIN { get; set; }
        public string NPI { get; set; }
        public string DocPath { get; set; }
        public string TaxCode { get; set; }
        public int? StatusId { get; set; }
        //[NotMapped]
        //[ForeignKey("StatusId")]
        //public SiteStatus siteStatus { get; set; }
        public DateTime CreateDate { get; set; }
        public DateTime? UpdateDate { get; set; }
        public int CreatedBy { get; set; }
        public int? UpdatedBy { get; set; }
        public string Password { get; set; }
        public decimal? Rate { get; set; }
        public bool IsShowHideTimesheet { get; set; }
        public string PayrollSubmitMsg { get; set; }
        public int? AlertDays { get; set; }
        public decimal? MileageRate { get; set; }
        public bool ShowAppointment { get; set; }
        public bool isofficesetting { get; set; }
        public string SftpUserName { get; set; }
        public string SftpPassword { get; set; }
        public bool IsEnableSms { get; set; }
        public int SessionTimeout { get; set; }
        public string TimeZoneId { get; set; }
        public string TimeZoneUtcOffset { get; set; }
        public bool IsFLSARuleorCARule { get; set; }
        public string LogoFileName { get; set; }
        public int? LogoId { get; set; }
        public string PayrollSubmitEmailMsg { get; set; }
        public string PaymentPublicAPIKey { get; set; }
        public string PaymentPrivateAPIKey { get; set; }

        public int? InvoiceDueDays { get; set; }

        public string AvailabilityDisclaimer { get; set; }
        public string WaystarSFTPUserName { get; set; }
        public string WaystarSftpPassword { get; set; }

        public string DCUpdateNotification { get; set; }
        public string MPMInvoiceNotification { get; set; }
        public string BillingNotification { get; set; }
        public string PMSUpdateNotification { get; set; }

        public string InvoiceReceiver { get; set; }
        public string PMSUpdate { get; set; }
        public string DCUpdate { get; set; }
        public string SenderId837File { get; set; }
        public string ReceiverId837File { get; set; }
        public string SiteCurrency { get; set; }
        public string ShortName { get; set; }
        public string MealBreakCnfMessage { get; set; }
        public string BigDataSftpUserName { get; set; }
        public string BigDataSftpPassword { get; set; }
        public string CompanyInvoicesComment { get; set; }
        public string LeaveCCMail { get; set; }
        public bool IsNoBreakTime { get; set; }
        public decimal? BillingAutoClosingAmount { get; set; }
        public string MyAppointmentMessage { get; set; }
        public string MyAvailabityCnfMessage { get; set; }
        public string AvalonSFTPUserName { get; set; }
        public string AvalonSFTPPassword { get; set; }
        public string MPMInvoiceNotificationPhone { get; set; }
        public string PMSUpdateNotificationPhone { get; set; }
        public string DCUpdateNotificationPhone { get; set; }
        public string BillingNotificationPhone { get; set; }
        public string ExternalId { get; set; }
        public int? InvoiceProcessingMonths { get; set; }
        public int? CalenderFilterRecordLimit { get; set; }
        public int? PRInvoiceMonths { get; set; }
        public string AvailityID { get; set; }
        public string MHEIN { get; set; }
        public string OTEIN { get; set; }
        public string STEIN { get; set; }
        public string MHNPI { get; set; }
        public string OTNPI { get; set; }
        public string STNPI { get; set; }
        public bool IsAISOAPNoteEvaluatorFeature { get; set; }
        public int? SMSCounts { get; set; }
    }
}
