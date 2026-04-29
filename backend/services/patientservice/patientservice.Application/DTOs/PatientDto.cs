using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace patientservice.Application.DTOs
{
    public class PatientDto : BaseDto
    {
        
      //  public string PatientFooterNotes { get; set; }
     //   public int? ClientInTakeFormId { get; set; }
      //  public string AgeDetails { get; set; }
        public int PatientId { get; set; }
        public string LastName { get; set; }
        public string FirstName { get; set; }
        public string MiddleName { get; set; }
        public string Prefix { get; set; }
        public string Suffix { get; set; }
       // public DateTime? ActiveFrom { get; set; }
       // public DateTime? ActiveTo { get; set; }
        public DateTime? DOB { get; set; }
        public string Color { get; set; }
        public string Email { get; set; }
        public string AdditionalEmail { get; set; }
        public string AdditionalNotes { get; set; }
        public bool IsActive { get; set; } = true;
       // public bool? DoNotSendSms { get; set; }
        //public int? SequenceNumber { get; set; }

        public bool? EnableClientSMS { get; set; }
        public string ExternalSoftwareId { get; set; }
        public int SiteId { get; set; }
        public int Gender { get; set; }
        public bool IsSoapNoteDownload { get; set; }
        //public bool IsVBMAPPEnabled { get; set; }
      //  public int LanguagePreferred { get; set; }
       // public int? ZoneId { get; set; }
        public int? StatusId { get; set; }
        //public int? SupervisorID { get; set; }
        //public string Filename { set; get; }
        //public string FilePath { set; get; }
        //public int? DocId { get; set; }
        //[NotMapped]
        //public int[] SelectedClientSibling { get; set; }
        //public string ENClientId
        //{
        //    get
        //    {
        //        return PatientDto.Base64Encode(this.PatientId.ToString());
        //    }
        //}

        [NotMapped]
        public int[] SelectedLanguageType { get; set; }
        [NotMapped]
        public int[] SelectedZoneType { get; set; }

        [NotMapped]
        public int[] SelectedNotificationSupervisor { get; set; }
        bool _isObyView = false;
        //public bool IsOnlyView
        //{
        //    get { return _isObyView; }
        //    set { _isObyView = value; }
        //}
        //private string _PatientFullName = string.Empty;
        //public string FullName
        //{
        //    get
        //    {
        //        if (!string.IsNullOrEmpty(_PatientFullName))
        //        {
        //            return _PatientFullName;
        //        }
        //        else
        //        {
        //            if (!string.IsNullOrEmpty(this.LastName))
        //            {
        //                return this.LastName + "  ,   " + this.FirstName;
        //            }
        //            else
        //            {
        //                return string.Empty;
        //            }

        //        }
        //    }
        //    set
        //    {
        //        _PatientFullName = value;
        //    }
        //}

        //private bool _isWindowReloadOnClose = false;
        //public bool IsWindowReloadOnClose
        //{
        //    get
        //    {
        //        return _isWindowReloadOnClose;
        //    }
        //    set
        //    {
        //        _isWindowReloadOnClose = value;
        //    }
        //}

        //public int[] PatientIdList { set; get; }
      //  public bool IsSendEmail { get; set; }
        //public bool IsLoginCreated { get; set; }
        //public bool IsEmailPresent { get; set; }
      //  public bool IsPasswordChanged { get; set; }
        public bool IsInternalClient { get; set; }
      //  public string MultipleZones { get; set; }
        //public bool IsEVV { get; set; }
       // public bool IsEVVEnable { get; set; }
      //  public string Status { get; set; }
     //   public int? ClientSiblingId { get; set; }
     //   public string _PatientZoneName { get; set; }
     //   public string WalletId { get; set; }

    }
}
