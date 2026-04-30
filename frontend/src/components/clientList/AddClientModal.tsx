import React, { useState, useRef } from "react";
import "../../../src/styles/css/addClientModal.css";

// ─── Types ────────────────────────────────────────────────────────────────────

type MainTab =
  | "client-biography"
  | "location"
  | "auth"
  | "auth-services"
  | "client-guarantor"
  | "related-files"
  | "custom-properties"
  | "assessments";

type AuthSubTab = "auth-header" | "funding-source";

interface BiographyForm {
  prefix: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  gender: string;
  language: string;
  dob: string;
  externalId: string;
  email: string;
  additionalEmail: string;
  zoneName: string;
  notificationSupervisor: string;
  status: string;
  notes: string;
  createLogin: boolean;
  internalClient: boolean;
  enableClientSms: boolean;
  active: boolean;
  soapNoteDownload: boolean;
}

interface LocationForm {
  name: string;
  address1: string;
  address2: string;
  address3: string;
  countryCode: string;
  phoneNumber: string;
  altPhoneNumber: string;
  state: string;
  city: string;
  zipCode: string;
  placeOfService: string;
  notes: string;
  defaultLocation: boolean;
  active: boolean;
  doNotUseForDriveTime: boolean;
}

interface AuthHeaderForm {
  description: string;
  onsetDate: string;
  diagnosis1: string;
  diagnosis2: string;
  diagnosis3: string;
  diagnosis4: string;
  treatmentType: string;
  authStatus: string;
  notes: string;
  referringPhysicianNpi: string;
  referringPhysicianFirst: string;
  referringPhysicianMiddle: string;
  referringPhysicianLast: string;
  clientApprovedHours: string;
  referralDate: string;
  authSubmittedDate: string;
  useInsuredForBilling: string;
  caseManager: string;
}

interface FundingSourceForm {
  fundingSource: string;
  insuranceId: string;
  authNumber: string;
  startDate: string;
  endDate: string;
  cms11: string;
  renderingSupervisor: string;
  authType: string;
  doNotValidate: boolean;
  oopm: string;
  mrn: string;
  coPay: string;
  coInsurance: string;
  deductible: string;
  cms4: string;
  maxByTotalAuth: string;
  maxByTotalAuthValue: string;
  renderingSupervisor2: string;
  box11c: string;
  signatureRequired: "yes" | "no";
  actingSupervisor: string;
}

interface GuarantorForm {
  firstName: string;
  lastName: string;
  gender: string;
  dob: string;
  groupNo: string;
  relationship: string;
  useInsured: boolean;
  primaryContact: boolean;
  publishMobile: boolean;
  emergencyContact: boolean;
  locationName: string;
  address1: string;
  address2: string;
  state: string;
  city: string;
  zipCode: string;
  countryCode: string;
  phone: string;
  altPhone: string;
  defaultLocation: boolean;
  active: boolean;
  smsReminder: boolean;
  notes: string;
}

interface RelatedFileForm {
  fileCategory: string;
  fundingSource: string;
  name: string;
  description: string;
  expiryDate: string;
}

interface CustomPropertiesForm {
  staffingExemptions: string;
  telehealth: string;
  allergyPeanuts: string;
  otherInfo: string;
  speechInfo: string;
  ptInfo: string;
  yatiSingh23: string;
  momPhone: string;
  hijukki: string;
  intakeFilled: string;
  dadName: string;
  momName: string;
  dadPhone: string;
  napTime: string;
  parentPresent: string;
  yatiSingh: string;
  emplo1: boolean;
  rs25: string;
  emplo2: string;
  haveLicense: string;
}

interface AssessmentsForm {
  vbMapp: string;
  ablls: string;
  afls: string;
  ados2: string;
  vineland3: string;
  peak: string;
}

interface ValidationErrors {
  [key: string]: string;
}

// ─── Default State ────────────────────────────────────────────────────────────

const defaultBio: BiographyForm = {
  prefix: "",
  firstName: "",
  middleName: "",
  lastName: "",
  suffix: "",
  gender: "",
  language: "",
  dob: "",
  externalId: "",
  email: "",
  additionalEmail: "",
  zoneName: "",
  notificationSupervisor: "",
  status: "active",
  notes: "",
  createLogin: false,
  internalClient: false,
  enableClientSms: false,
  active: true,
  soapNoteDownload: false,
};

const defaultLocation: LocationForm = {
  name: "",
  address1: "",
  address2: "",
  address3: "",
  countryCode: "US+1",
  phoneNumber: "",
  altPhoneNumber: "",
  state: "",
  city: "",
  zipCode: "",
  placeOfService: "",
  notes: "",
  defaultLocation: false,
  active: true,
  doNotUseForDriveTime: false,
};

const defaultAuthHeader: AuthHeaderForm = {
  description: "",
  onsetDate: "",
  diagnosis1: "F84.0",
  diagnosis2: "",
  diagnosis3: "",
  diagnosis4: "",
  treatmentType: "",
  authStatus: "",
  notes: "",
  referringPhysicianNpi: "",
  referringPhysicianFirst: "",
  referringPhysicianMiddle: "",
  referringPhysicianLast: "",
  clientApprovedHours: "",
  referralDate: "",
  authSubmittedDate: "",
  useInsuredForBilling: "",
  caseManager: "",
};

const defaultFunding: FundingSourceForm = {
  fundingSource: "",
  insuranceId: "",
  authNumber: "",
  startDate: "",
  endDate: "",
  cms11: "",
  renderingSupervisor: "",
  authType: "",
  doNotValidate: false,
  oopm: "",
  mrn: "",
  coPay: "",
  coInsurance: "",
  deductible: "",
  cms4: "",
  maxByTotalAuth: "",
  maxByTotalAuthValue: "",
  renderingSupervisor2: "",
  box11c: "",
  signatureRequired: "yes",
  actingSupervisor: "",
};

const defaultGuarantor: GuarantorForm = {
  firstName: "",
  lastName: "",
  gender: "",
  dob: "",
  groupNo: "",
  relationship: "",
  useInsured: false,
  primaryContact: false,
  publishMobile: false,
  emergencyContact: false,
  locationName: "",
  address1: "",
  address2: "",
  state: "",
  city: "",
  zipCode: "",
  countryCode: "US+1",
  phone: "",
  altPhone: "",
  defaultLocation: false,
  active: true,
  smsReminder: false,
  notes: "",
};

const defaultRelatedFile: RelatedFileForm = {
  fileCategory: "",
  fundingSource: "",
  name: "",
  description: "",
  expiryDate: "",
};

const defaultCustomProps: CustomPropertiesForm = {
  staffingExemptions: "",
  telehealth: "",
  allergyPeanuts: "",
  otherInfo: "",
  speechInfo: "",
  ptInfo: "",
  yatiSingh23: "",
  momPhone: "",
  hijukki: "",
  intakeFilled: "",
  dadName: "",
  momName: "",
  dadPhone: "",
  napTime: "",
  parentPresent: "",
  yatiSingh: "",
  emplo1: false,
  rs25: "",
  emplo2: "",
  haveLicense: "",
};

const defaultAssessments: AssessmentsForm = {
  vbMapp: "disabled",
  ablls: "disabled",
  afls: "disabled",
  ados2: "disabled",
  vineland3: "disabled",
  peak: "disabled",
};

// ─── Static Data ──────────────────────────────────────────────────────────────

const US_STATES = [
  "Alabama","Alaska","Arizona","California","Colorado",
  "Florida","Georgia","Illinois","New York","Texas","Washington",
];

const ASSESSMENT_ROWS: { field: keyof AssessmentsForm; label: string }[] = [
  { field: "vbMapp",    label: "VB-MAPP"   },
  { field: "ablls",     label: "ABLLS-R"   },
  { field: "afls",      label: "AFLS"      },
  { field: "ados2",     label: "ADOS-2"    },
  { field: "vineland3", label: "Vineland-3"},
  { field: "peak",      label: "PEAK"      },
];

// ─── Props ────────────────────────────────────────────────────────────────────

interface Props {
  open: boolean;
  onClose: () => void;
  onSave?: (data: {
    bio: BiographyForm;
    location: LocationForm;
    authHeader: AuthHeaderForm;
    funding: FundingSourceForm;
    guarantor: GuarantorForm;
    relatedFile: RelatedFileForm;
    customProps: CustomPropertiesForm;
    assessments: AssessmentsForm;
  }) => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

const AddClientModal: React.FC<Props> = ({ open, onClose, onSave }) => {
  // ── Tab state
  const [activeTab, setActiveTab] = useState<MainTab>("client-biography");
  const [authSubTab, setAuthSubTab] = useState<AuthSubTab>("auth-header");

  // ── Form state
  const [bio, setBio]                   = useState<BiographyForm>(defaultBio);
  const [location, setLocation]         = useState<LocationForm>(defaultLocation);
  const [authHeader, setAuthHeader]     = useState<AuthHeaderForm>(defaultAuthHeader);
  const [funding, setFunding]           = useState<FundingSourceForm>(defaultFunding);
  const [guarantor, setGuarantor]       = useState<GuarantorForm>(defaultGuarantor);
  const [relatedFile, setRelatedFile]   = useState<RelatedFileForm>(defaultRelatedFile);
  const [customProps, setCustomProps]   = useState<CustomPropertiesForm>(defaultCustomProps);
  const [assessments, setAssessments]   = useState<AssessmentsForm>(defaultAssessments);

  // ── File refs
  const avatarInputRef    = useRef<HTMLInputElement>(null);
  const authFileInputRef  = useRef<HTMLInputElement>(null);
  const rfFileInputRef    = useRef<HTMLInputElement>(null);

  // ── File state
  const [avatarUrl, setAvatarUrl]           = useState<string | null>(null);
  const [authFileName, setAuthFileName]     = useState<string>("");
  const [rfFileName, setRfFileName]         = useState<string>("");

  // ── Validation errors
  const [bioErrors, setBioErrors]           = useState<ValidationErrors>({});
  const [locationErrors, setLocationErrors] = useState<ValidationErrors>({});
  const [authErrors, setAuthErrors]         = useState<ValidationErrors>({});
  const [fundingErrors, setFundingErrors]   = useState<ValidationErrors>({});

  // ─── Field update helpers ──────────────────────────────────────────────────

  const updateBio = (field: keyof BiographyForm, value: string | boolean) => {
    setBio((prev) => ({ ...prev, [field]: value }));
    if (bioErrors[field]) setBioErrors((p) => { const n = { ...p }; delete n[field]; return n; });
  };

  const updateLocation = (field: keyof LocationForm, value: string | boolean) => {
    setLocation((prev) => ({ ...prev, [field]: value }));
    if (locationErrors[field]) setLocationErrors((p) => { const n = { ...p }; delete n[field]; return n; });
  };

  const updateAuthHeader = (field: keyof AuthHeaderForm, value: string) => {
    setAuthHeader((prev) => ({ ...prev, [field]: value }));
    if (authErrors[field]) setAuthErrors((p) => { const n = { ...p }; delete n[field]; return n; });
  };

  const updateFunding = (field: keyof FundingSourceForm, value: string | boolean) => {
    setFunding((prev) => ({ ...prev, [field]: value }));
    if (fundingErrors[field]) setFundingErrors((p) => { const n = { ...p }; delete n[field]; return n; });
  };

  const updateGuarantor = (field: keyof GuarantorForm, value: string | boolean) => {
    setGuarantor((prev) => ({ ...prev, [field]: value }));
  };

  const updateRelatedFile = (field: keyof RelatedFileForm, value: string) => {
    setRelatedFile((prev) => ({ ...prev, [field]: value }));
  };

  const updateCustomProps = (field: keyof CustomPropertiesForm, value: string | boolean) => {
    setCustomProps((prev) => ({ ...prev, [field]: value }));
  };

  const updateAssessments = (field: keyof AssessmentsForm, value: string) => {
    setAssessments((prev) => ({ ...prev, [field]: value }));
  };

  // ─── File handlers ─────────────────────────────────────────────────────────

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setAvatarUrl(URL.createObjectURL(file));
  };

  const handleAuthFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setAuthFileName(file.name);
  };

  const handleRfFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setRfFileName(file.name);
  };

  // ─── Validation ────────────────────────────────────────────────────────────

  const validateBio = (): boolean => {
    const errors: ValidationErrors = {};
    if (!bio.firstName.trim()) errors.firstName = "Required";
    if (!bio.lastName.trim())  errors.lastName  = "Required";
    if (!bio.gender)           errors.gender    = "Required";
    if (!bio.language)         errors.language  = "Required";
    if (!bio.dob)              errors.dob       = "Required";
    if (!bio.zoneName)         errors.zoneName  = "Required";
    if (!bio.status)           errors.status    = "Required";
    setBioErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateLocation = (): boolean => {
    const errors: ValidationErrors = {};
    if (!location.name.trim())    errors.name    = "Required";
    if (!location.address1.trim())errors.address1= "Required";
    if (!location.state)          errors.state   = "Required";
    if (!location.city.trim())    errors.city    = "Required";
    if (!location.zipCode.trim()) errors.zipCode = "Required";
    if (!location.placeOfService) errors.placeOfService = "Required";
    setLocationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateAuthHeader = (): boolean => {
    const errors: ValidationErrors = {};
    if (!authHeader.description.trim()) errors.description  = "Required";
    if (!authHeader.onsetDate)          errors.onsetDate    = "Required";
    if (!authHeader.diagnosis1.trim())  errors.diagnosis1   = "Required";
    if (!authHeader.treatmentType)      errors.treatmentType= "Required";
    if (!authHeader.authStatus)         errors.authStatus   = "Required";
    setAuthErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateFunding = (): boolean => {
    const errors: ValidationErrors = {};
    if (!funding.fundingSource)         errors.fundingSource        = "Required";
    if (!funding.insuranceId.trim())    errors.insuranceId          = "Required";
    if (!funding.authNumber.trim())     errors.authNumber           = "Required";
    if (!funding.startDate)             errors.startDate            = "Required";
    if (!funding.endDate)               errors.endDate              = "Required";
    if (!funding.renderingSupervisor)   errors.renderingSupervisor  = "Required";
    if (!funding.authType)              errors.authType             = "Required";
    setFundingErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ─── Tab switch ────────────────────────────────────────────────────────────

  const handleTabSwitch = (tab: MainTab) => {
    setActiveTab(tab);
  };

  // ─── Save ──────────────────────────────────────────────────────────────────

  const handleSave = () => {
    onSave?.({ bio, location, authHeader, funding, guarantor, relatedFile, customProps, assessments });
  };

  // ─── Reset & Close ─────────────────────────────────────────────────────────

  const resetAndClose = () => {
    setBio(defaultBio);
    setLocation(defaultLocation);
    setAuthHeader(defaultAuthHeader);
    setFunding(defaultFunding);
    setGuarantor(defaultGuarantor);
    setRelatedFile(defaultRelatedFile);
    setCustomProps(defaultCustomProps);
    setAssessments(defaultAssessments);
    setAvatarUrl(null);
    setAuthFileName("");
    setRfFileName("");
    setBioErrors({});
    setLocationErrors({});
    setAuthErrors({});
    setFundingErrors({});
    setActiveTab("client-biography");
    setAuthSubTab("auth-header");
    onClose();
  };

  // ─── Utility ───────────────────────────────────────────────────────────────

  const errCls = (err?: string) => (err ? " form-input--error" : "");

  if (!open) return null;

  // ─── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="modal-backdrop" id="addClientModalBackdrop">
      <div className="modal modal--large" id="addClientModal">

        {/* ════ HEADER ════ */}
        <div className="modal-header modal-header--blue">
          <h3 className="modal-title">Client Details:</h3>
          <button className="modal-close-btn" onClick={resetAndClose}>✕</button>
        </div>

        {/* ════ MAIN TABS ════ */}
        <div className="modal-tabs-wrapper">
          <div className="modal-tabs" id="addClientTabs">
            {(
              [
                { key: "client-biography",  label: "Client Biography"   },
                { key: "location",          label: "Location"           },
                { key: "auth",              label: "Auth"               },
                { key: "auth-services",     label: "Auth Services"      },
                { key: "client-guarantor",  label: "Client Guarantor"   },
                { key: "related-files",     label: "Related Files"      },
                { key: "custom-properties", label: "Custom Properties"  },
                { key: "assessments",       label: "Assessments"        },
              ] as { key: MainTab; label: string }[]
            ).map(({ key, label }) => (
              <button
                key={key}
                className={`modal-tab${activeTab === key ? " active" : ""}`}
                onClick={() => handleTabSwitch(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ════ BODY ════ */}
        <div className="modal-body modal-body--scrollable" id="addClientModalBody">
          <div className="modal-body-inner">

            {/* ══════════════════════════════════════════
                TAB: CLIENT BIOGRAPHY
            ══════════════════════════════════════════ */}
            {activeTab === "client-biography" && (
              <div className="tab-panel active" id="tab-client-biography">
                <div className="flex gap-55 align-items-start">
                  {/* Avatar Upload */}
                  <div className="avatar-upload-section">
                    <div className="avatar-preview" id="avatarPreview">
                      {avatarUrl ? (
                        <img
                          src={avatarUrl}
                          alt="Avatar"
                          style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }}
                        />
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#aab0bc" strokeWidth="1.5">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      )}
                    </div>
                    <input type="file" ref={avatarInputRef} accept="image/*" style={{ display: "none" }} onChange={handleAvatarChange} />
                    <button className="btn-upload" onClick={() => avatarInputRef.current?.click()}>Upload</button>
                  </div>

                  {/* Form Fields */}
                  <div style={{ flex: 1 }}>
                    <div className="form-grid form-grid--3col">
                      {/* Prefix */}
                      <div className="form-group">
                        <label className="form-label">Prefix</label>
                        <input type="text" className="form-input" value={bio.prefix} onChange={(e) => updateBio("prefix", e.target.value)} />
                      </div>
                      {/* First Name */}
                      <div className="form-group">
                        <label className="form-label">First Name <span className="required">*</span></label>
                        <input type="text" className={`form-input${errCls(bioErrors.firstName)}`} value={bio.firstName} onChange={(e) => updateBio("firstName", e.target.value)} />
                        {bioErrors.firstName && <span className="field-error">{bioErrors.firstName}</span>}
                      </div>
                      {/* Middle Name */}
                      <div className="form-group">
                        <label className="form-label">Middle Name</label>
                        <input type="text" className="form-input" value={bio.middleName} onChange={(e) => updateBio("middleName", e.target.value)} />
                      </div>
                      {/* Last Name */}
                      <div className="form-group">
                        <label className="form-label">Last Name <span className="required">*</span></label>
                        <input type="text" className={`form-input${errCls(bioErrors.lastName)}`} value={bio.lastName} onChange={(e) => updateBio("lastName", e.target.value)} />
                        {bioErrors.lastName && <span className="field-error">{bioErrors.lastName}</span>}
                      </div>
                      {/* Suffix */}
                      <div className="form-group">
                        <label className="form-label">Suffix</label>
                        <input type="text" className="form-input" value={bio.suffix} onChange={(e) => updateBio("suffix", e.target.value)} />
                      </div>
                      {/* Gender */}
                      <div className="form-group">
                        <label className="form-label">Gender <span className="required">*</span></label>
                        <div className="custom-select-box">
                          <select className={`form-select${errCls(bioErrors.gender)}`} value={bio.gender} onChange={(e) => updateBio("gender", e.target.value)}>
                            <option value="">--Select--</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        {bioErrors.gender && <span className="field-error">{bioErrors.gender}</span>}
                      </div>
                      {/* Language */}
                      <div className="form-group">
                        <label className="form-label">Language <span className="required">*</span></label>
                        <div className="custom-select-box">
                          <select className={`form-select${errCls(bioErrors.language)}`} value={bio.language} onChange={(e) => updateBio("language", e.target.value)}>
                            <option value="">--Select--</option>
                            <option value="english">English</option>
                            <option value="spanish">Spanish</option>
                            <option value="french">French</option>
                            <option value="albanian">Albanian</option>
                          </select>
                        </div>
                        {bioErrors.language && <span className="field-error">{bioErrors.language}</span>}
                      </div>
                      {/* DOB */}
                      <div className="form-group">
                        <label className="form-label">DOB <span className="required">*</span></label>
                        <input type="date" className={`form-input form-input--date${errCls(bioErrors.dob)}`} value={bio.dob} onChange={(e) => updateBio("dob", e.target.value)} />
                        {bioErrors.dob && <span className="field-error">{bioErrors.dob}</span>}
                      </div>
                      {/* External Id */}
                      <div className="form-group">
                        <label className="form-label">External Id</label>
                        <input type="text" className="form-input" value={bio.externalId} onChange={(e) => updateBio("externalId", e.target.value)} />
                      </div>
                      {/* Email */}
                      <div className="form-group">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-input" placeholder="e.g. myname@example.net" value={bio.email} onChange={(e) => updateBio("email", e.target.value)} />
                      </div>
                      {/* Additional Email */}
                      <div className="form-group">
                        <label className="form-label">Additional Email</label>
                        <input type="email" className="form-input" placeholder="e.g. myname@example.net" value={bio.additionalEmail} onChange={(e) => updateBio("additionalEmail", e.target.value)} />
                      </div>
                      {/* Zone Name */}
                      <div className="form-group">
                        <label className="form-label">Zone Name <span className="required">*</span></label>
                        <div className="custom-select-box">
                          <select className={`form-select${errCls(bioErrors.zoneName)}`} value={bio.zoneName} onChange={(e) => updateBio("zoneName", e.target.value)}>
                            <option value="">--Select--</option>
                            <option value="hotspot">Hotspot Zone</option>
                            <option value="red">Red Zone</option>
                            <option value="blue">Blue Zone</option>
                          </select>
                        </div>
                        {bioErrors.zoneName && <span className="field-error">{bioErrors.zoneName}</span>}
                      </div>
                    </div>

                    {/* Notification Supervisor */}
                    <div className="form-group form-group--full">
                      <label className="form-label">Notification Supervisor</label>
                      <input type="text" className="form-input" value={bio.notificationSupervisor} onChange={(e) => updateBio("notificationSupervisor", e.target.value)} />
                    </div>

                    {/* Status + Notes */}
                    <div className="form-grid form-grid--status-notes">
                      <div className="form-group">
                        <label className="form-label">Status <span className="required">*</span></label>
                        <div className="custom-select-box">
                          <select className={`form-select${errCls(bioErrors.status)}`} value={bio.status} onChange={(e) => updateBio("status", e.target.value)}>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                          </select>
                        </div>
                        {bioErrors.status && <span className="field-error">{bioErrors.status}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Notes</label>
                        <textarea className="form-textarea" rows={4} value={bio.notes} onChange={(e) => updateBio("notes", e.target.value)} />
                      </div>
                    </div>

                    {/* Checkboxes */}
                    <div className="checkbox-grid">
                      {(
                        [
                          { field: "createLogin",    label: "Create Login"      },
                          { field: "internalClient", label: "Internal Client"   },
                          { field: "enableClientSms",label: "Enable Client SMS" },
                          { field: "active",         label: "Active"            },
                          { field: "soapNoteDownload",label:"Soap Note Download"},
                        ] as { field: keyof BiographyForm; label: string }[]
                      ).map(({ field, label }) => (
                        <label key={field} className="checkbox-label">
                          <input type="checkbox" className="form-checkbox" checked={bio[field] as boolean} onChange={(e) => updateBio(field, e.target.checked)} />
                          <span className="checkbox-custom" />
                          {label}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ══════════════════════════════════════════
                TAB: LOCATION
            ══════════════════════════════════════════ */}
            {activeTab === "location" && (
              <div className="tab-panel active" id="tab-location">
                <div className="card">
                  <div className="form-grid form-grid--3col">
                    {/* Name */}
                    <div className="form-group">
                      <label className="form-label">Name <span className="required">*</span></label>
                      <input type="text" className={`form-input${errCls(locationErrors.name)}`} value={location.name} onChange={(e) => updateLocation("name", e.target.value)} />
                      {locationErrors.name && <span className="field-error">{locationErrors.name}</span>}
                    </div>
                    {/* Address 1 */}
                    <div className="form-group">
                      <label className="form-label">Address 1 <span className="required">*</span></label>
                      <input type="text" className={`form-input${errCls(locationErrors.address1)}`} value={location.address1} onChange={(e) => updateLocation("address1", e.target.value)} />
                      {locationErrors.address1 && <span className="field-error">{locationErrors.address1}</span>}
                    </div>
                    {/* Address 2 */}
                    <div className="form-group">
                      <label className="form-label">Address 2</label>
                      <input type="text" className="form-input" value={location.address2} onChange={(e) => updateLocation("address2", e.target.value)} />
                    </div>
                    {/* Address 3 */}
                    <div className="form-group">
                      <label className="form-label">Address 3</label>
                      <input type="text" className="form-input" value={location.address3} onChange={(e) => updateLocation("address3", e.target.value)} />
                    </div>
                    {/* Country Code */}
                    <div className="form-group">
                      <label className="form-label">Country Code</label>
                      <div className="custom-select-box">
                        <select className="form-select" value={location.countryCode} onChange={(e) => updateLocation("countryCode", e.target.value)}>
                          <option value="US+1">US +1</option>
                          <option value="UK+44">UK +44</option>
                          <option value="IN+91">IN +91</option>
                          <option value="CA+1">CA +1</option>
                          <option value="AU+61">AU +61</option>
                        </select>
                      </div>
                    </div>
                    {/* Phone Number */}
                    <div className="form-group">
                      <label className="form-label">Phone Number</label>
                      <input type="tel" className="form-input" placeholder="Enter 10-digit number" value={location.phoneNumber} onChange={(e) => updateLocation("phoneNumber", e.target.value)} />
                    </div>
                    {/* Alt Phone */}
                    <div className="form-group">
                      <label className="form-label">Alternative Phone Number</label>
                      <input type="tel" className="form-input" placeholder="Enter 10-digit number" value={location.altPhoneNumber} onChange={(e) => updateLocation("altPhoneNumber", e.target.value)} />
                    </div>
                    {/* State */}
                    <div className="form-group">
                      <label className="form-label">State <span className="required">*</span></label>
                      <div className="custom-select-box">
                        <select className={`form-select${errCls(locationErrors.state)}`} value={location.state} onChange={(e) => updateLocation("state", e.target.value)}>
                          <option value="">--Select--</option>
                          {US_STATES.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </div>
                      {locationErrors.state && <span className="field-error">{locationErrors.state}</span>}
                    </div>
                    {/* City */}
                    <div className="form-group">
                      <label className="form-label">City <span className="required">*</span></label>
                      <input type="text" className={`form-input${errCls(locationErrors.city)}`} value={location.city} onChange={(e) => updateLocation("city", e.target.value)} />
                      {locationErrors.city && <span className="field-error">{locationErrors.city}</span>}
                    </div>
                    {/* Zip Code */}
                    <div className="form-group">
                      <label className="form-label">Zip Code <span className="required">*</span></label>
                      <input type="text" className={`form-input${errCls(locationErrors.zipCode)}`} value={location.zipCode} onChange={(e) => updateLocation("zipCode", e.target.value)} />
                      {locationErrors.zipCode && <span className="field-error">{locationErrors.zipCode}</span>}
                    </div>
                    {/* Place Of Service */}
                    <div className="form-group">
                      <label className="form-label">Place Of Service <span className="required">*</span></label>
                      <div className="custom-select-box">
                        <select className={`form-select${errCls(locationErrors.placeOfService)}`} value={location.placeOfService} onChange={(e) => updateLocation("placeOfService", e.target.value)}>
                          <option value="">--Select--</option>
                          <option value="home">Home</option>
                          <option value="office">Office</option>
                          <option value="school">School</option>
                          <option value="clinic">Clinic</option>
                          <option value="telehealth">Telehealth</option>
                        </select>
                      </div>
                      {locationErrors.placeOfService && <span className="field-error">{locationErrors.placeOfService}</span>}
                    </div>
                    {/* Notes */}
                    <div className="form-group">
                      <label className="form-label">Notes</label>
                      <textarea className="form-textarea location-notes" rows={3} value={location.notes} onChange={(e) => updateLocation("notes", e.target.value)} />
                    </div>
                  </div>

                  {/* Location Checkboxes */}
                  <div className="checkbox-grid">
                    {(
                      [
                        { field: "defaultLocation",       label: "Default Location"            },
                        { field: "active",                label: "Active"                      },
                        { field: "doNotUseForDriveTime",  label: "Do Not Use For Drive Time"   },
                      ] as { field: keyof LocationForm; label: string }[]
                    ).map(({ field, label }) => (
                      <label key={field} className="checkbox-label">
                        <input type="checkbox" className="form-checkbox" checked={location[field] as boolean} onChange={(e) => updateLocation(field, e.target.checked)} />
                        <span className="checkbox-custom" />
                        {label}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ══════════════════════════════════════════
                TAB: AUTH
            ══════════════════════════════════════════ */}
            {activeTab === "auth" && (
              <div className="tab-panel active" id="tab-auth">
                {/* Auth Sub-Tabs */}
                <div className="subtabs-wrapper">
                  <button className={`subtab-item${authSubTab === "auth-header" ? " active" : ""}`} onClick={() => setAuthSubTab("auth-header")}>Auth Header</button>
                  <button className={`subtab-item${authSubTab === "funding-source" ? " active" : ""}`} onClick={() => setAuthSubTab("funding-source")}>Funding Source</button>
                </div>

                {/* ── SUB-TAB: AUTH HEADER ── */}
                {authSubTab === "auth-header" && (
                  <div className="auth-subtab-panel card active" id="subtab-auth-header">
                    <div className="form-grid form-grid--3col">
                      {/* Description */}
                      <div className="form-group">
                        <label className="form-label">Description <span className="required">*</span></label>
                        <input type="text" className={`form-input${errCls(authErrors.description)}`} value={authHeader.description} onChange={(e) => updateAuthHeader("description", e.target.value)} />
                        {authErrors.description && <span className="field-error">{authErrors.description}</span>}
                      </div>
                      {/* Onset Date */}
                      <div className="form-group">
                        <label className="form-label">Onset Date <span className="required">*</span></label>
                        <input type="date" className={`form-input form-input--date${errCls(authErrors.onsetDate)}`} value={authHeader.onsetDate} onChange={(e) => updateAuthHeader("onsetDate", e.target.value)} />
                        {authErrors.onsetDate && <span className="field-error">{authErrors.onsetDate}</span>}
                      </div>
                      {/* Diagnosis 1 */}
                      <div className="form-group">
                        <label className="form-label">Diagnosis 1 <span className="required">*</span></label>
                        <input type="text" className={`form-input${errCls(authErrors.diagnosis1)}`} value={authHeader.diagnosis1} onChange={(e) => updateAuthHeader("diagnosis1", e.target.value)} />
                        {authErrors.diagnosis1 && <span className="field-error">{authErrors.diagnosis1}</span>}
                      </div>
                      {/* Diagnosis 2 */}
                      <div className="form-group">
                        <label className="form-label">Diagnosis 2</label>
                        <input type="text" className="form-input" value={authHeader.diagnosis2} onChange={(e) => updateAuthHeader("diagnosis2", e.target.value)} />
                      </div>
                      {/* Diagnosis 3 */}
                      <div className="form-group">
                        <label className="form-label">Diagnosis 3</label>
                        <input type="text" className="form-input" value={authHeader.diagnosis3} onChange={(e) => updateAuthHeader("diagnosis3", e.target.value)} />
                      </div>
                      {/* Diagnosis 4 */}
                      <div className="form-group">
                        <label className="form-label">Diagnosis 4</label>
                        <input type="text" className="form-input" value={authHeader.diagnosis4} onChange={(e) => updateAuthHeader("diagnosis4", e.target.value)} />
                      </div>
                      {/* Treatment Type */}
                      <div className="form-group">
                        <label className="form-label">Treatment Type <span className="required">*</span></label>
                        <div className="custom-select-box">
                          <select className={`form-select${errCls(authErrors.treatmentType)}`} value={authHeader.treatmentType} onChange={(e) => updateAuthHeader("treatmentType", e.target.value)}>
                            <option value="">--Select--</option>
                            <option value="aba">ABA</option>
                            <option value="speech">Speech</option>
                            <option value="occupational">Occupational</option>
                          </select>
                        </div>
                        {authErrors.treatmentType && <span className="field-error">{authErrors.treatmentType}</span>}
                      </div>
                      {/* Auth Status */}
                      <div className="form-group">
                        <label className="form-label">Auth Status <span className="required">*</span></label>
                        <div className="custom-select-box">
                          <select className={`form-select${errCls(authErrors.authStatus)}`} value={authHeader.authStatus} onChange={(e) => updateAuthHeader("authStatus", e.target.value)}>
                            <option value="">--Select--</option>
                            <option value="active">Active</option>
                            <option value="pending">Pending</option>
                            <option value="expired">Expired</option>
                            <option value="denied">Denied</option>
                          </select>
                        </div>
                        {authErrors.authStatus && <span className="field-error">{authErrors.authStatus}</span>}
                      </div>
                      {/* Notes */}
                      <div className="form-group">
                        <label className="form-label">Notes</label>
                        <input type="text" className="form-input" value={authHeader.notes} onChange={(e) => updateAuthHeader("notes", e.target.value)} />
                      </div>
                      {/* Referring Physician NPI */}
                      <div className="form-group">
                        <label className="form-label">Referring Physician NPI</label>
                        <input type="text" className="form-input" value={authHeader.referringPhysicianNpi} onChange={(e) => updateAuthHeader("referringPhysicianNpi", e.target.value)} />
                      </div>
                      {/* Referring Physician First Name */}
                      <div className="form-group">
                        <label className="form-label">Referring Physician First Name</label>
                        <input type="text" className="form-input" value={authHeader.referringPhysicianFirst} onChange={(e) => updateAuthHeader("referringPhysicianFirst", e.target.value)} />
                      </div>
                      {/* Referring Physician Middle Name */}
                      <div className="form-group">
                        <label className="form-label">Referring Physician Middle Name</label>
                        <input type="text" className="form-input" value={authHeader.referringPhysicianMiddle} onChange={(e) => updateAuthHeader("referringPhysicianMiddle", e.target.value)} />
                      </div>
                      {/* Referring Physician Last Name */}
                      <div className="form-group">
                        <label className="form-label">Referring Physician Last Name</label>
                        <input type="text" className="form-input" value={authHeader.referringPhysicianLast} onChange={(e) => updateAuthHeader("referringPhysicianLast", e.target.value)} />
                      </div>
                      {/* Client Approved Hours */}
                      <div className="form-group">
                        <label className="form-label">Client Approved Hours</label>
                        <input type="text" className="form-input" value={authHeader.clientApprovedHours} onChange={(e) => updateAuthHeader("clientApprovedHours", e.target.value)} />
                      </div>
                      {/* Referral Date */}
                      <div className="form-group">
                        <label className="form-label">Referral Date</label>
                        <input type="date" className="form-input form-input--date" value={authHeader.referralDate} onChange={(e) => updateAuthHeader("referralDate", e.target.value)} />
                      </div>
                      {/* Auth Submitted Date */}
                      <div className="form-group">
                        <label className="form-label">Auth Submitted Date</label>
                        <input type="date" className="form-input form-input--date" value={authHeader.authSubmittedDate} onChange={(e) => updateAuthHeader("authSubmittedDate", e.target.value)} />
                      </div>
                      {/* Use Insured for Billing */}
                      <div className="form-group">
                        <label className="form-label">Use Insured for Billing</label>
                        <div className="custom-select-box">
                          <select className="form-select" value={authHeader.useInsuredForBilling} onChange={(e) => updateAuthHeader("useInsuredForBilling", e.target.value)}>
                            <option value="">--Select--</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                          </select>
                        </div>
                      </div>
                      {/* Case Manager */}
                      <div className="form-group">
                        <label className="form-label">Case Manager</label>
                        <div className="custom-select-box">
                          <select className="form-select" value={authHeader.caseManager} onChange={(e) => updateAuthHeader("caseManager", e.target.value)}>
                            <option value="">--Select--</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── SUB-TAB: FUNDING SOURCE ── */}
                {authSubTab === "funding-source" && (
                  <div className="auth-subtab-panel card active" id="subtab-funding-source">
                    {/* Row 1 — 3 col */}
                    <div className="form-grid form-grid--3col">
                      <div className="form-group">
                        <label className="form-label">Funding Source <span className="required">*</span></label>
                        <div className="custom-select-box">
                          <select className={`form-select${errCls(fundingErrors.fundingSource)}`} value={funding.fundingSource} onChange={(e) => updateFunding("fundingSource", e.target.value)}>
                            <option value="">--Select--</option>
                            <option value="aetna">Aetna</option>
                            <option value="bluecross">Blue Cross</option>
                            <option value="medicaid">Medicaid</option>
                            <option value="medicare">Medicare</option>
                            <option value="unitedhealth">United Health</option>
                          </select>
                        </div>
                        {fundingErrors.fundingSource && <span className="field-error">{fundingErrors.fundingSource}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Insurance Id <span className="required">*</span></label>
                        <input type="text" className={`form-input${errCls(fundingErrors.insuranceId)}`} value={funding.insuranceId} onChange={(e) => updateFunding("insuranceId", e.target.value)} />
                        {fundingErrors.insuranceId && <span className="field-error">{fundingErrors.insuranceId}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Auth Number <span className="required">*</span></label>
                        <input type="text" className={`form-input${errCls(fundingErrors.authNumber)}`} value={funding.authNumber} onChange={(e) => updateFunding("authNumber", e.target.value)} />
                        {fundingErrors.authNumber && <span className="field-error">{fundingErrors.authNumber}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Start Date <span className="required">*</span></label>
                        <input type="date" className={`form-input form-input--date${errCls(fundingErrors.startDate)}`} value={funding.startDate} onChange={(e) => updateFunding("startDate", e.target.value)} />
                        {fundingErrors.startDate && <span className="field-error">{fundingErrors.startDate}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">End Date <span className="required">*</span></label>
                        <input type="date" className={`form-input form-input--date${errCls(fundingErrors.endDate)}`} value={funding.endDate} onChange={(e) => updateFunding("endDate", e.target.value)} />
                        {fundingErrors.endDate && <span className="field-error">{fundingErrors.endDate}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">CMS 11 (Group No)</label>
                        <input type="text" className="form-input" value={funding.cms11} onChange={(e) => updateFunding("cms11", e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Rendering Supervisor <span className="required">*</span></label>
                        <div className="custom-select-box">
                          <select className={`form-select${errCls(fundingErrors.renderingSupervisor)}`} value={funding.renderingSupervisor} onChange={(e) => updateFunding("renderingSupervisor", e.target.value)}>
                            <option value="">--Select--</option>
                          </select>
                        </div>
                        {fundingErrors.renderingSupervisor && <span className="field-error">{fundingErrors.renderingSupervisor}</span>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Auth Type <span className="required">*</span></label>
                        <div className="custom-select-box">
                          <select className={`form-select${errCls(fundingErrors.authType)}`} value={funding.authType} onChange={(e) => updateFunding("authType", e.target.value)}>
                            <option value="">--Select--</option>
                            <option value="units">Units</option>
                            <option value="hours">Hours</option>
                            <option value="visits">Visits</option>
                          </select>
                        </div>
                        {fundingErrors.authType && <span className="field-error">{fundingErrors.authType}</span>}
                      </div>
                      {/* Upload Auth */}
                      <div className="form-group">
                        <label className="form-label">Upload Auth</label>
                        <div className="upload-auth-group">
                          <button type="button" className="btn-file-select" onClick={() => authFileInputRef.current?.click()}>
                            {authFileName || "Select files..."}
                          </button>
                          <button type="button" className="btn-download">Download</button>
                          <input type="file" ref={authFileInputRef} style={{ display: "none" }} multiple onChange={handleAuthFileChange} />
                        </div>
                      </div>
                    </div>

                    {/* Do not validate */}
                    <div className="form-group form-group--full mb-14">
                      <label className="checkbox-label">
                        <input type="checkbox" className="form-checkbox" checked={funding.doNotValidate} onChange={(e) => updateFunding("doNotValidate", e.target.checked)} />
                        <span className="checkbox-custom" />
                        Do not validate visit against this auth
                      </label>
                    </div>

                    {/* OOPM | MRN — 2 col */}
                    <div className="form-grid form-grid--2col">
                      <div className="form-group">
                        <label className="form-label">OOPM</label>
                        <input type="text" className="form-input" value={funding.oopm} onChange={(e) => updateFunding("oopm", e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">MRN#</label>
                        <input type="text" className="form-input" value={funding.mrn} onChange={(e) => updateFunding("mrn", e.target.value)} />
                      </div>
                    </div>

                    {/* Co Pay | Co Insurance | Deductible | CMS 4 — 4 col */}
                    <div className="form-grid form-grid--4col">
                      <div className="form-group">
                        <label className="form-label">Co Pay</label>
                        <input type="text" className="form-input" value={funding.coPay} onChange={(e) => updateFunding("coPay", e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Co Insurance</label>
                        <input type="text" className="form-input" value={funding.coInsurance} onChange={(e) => updateFunding("coInsurance", e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Deductible</label>
                        <input type="text" className="form-input" value={funding.deductible} onChange={(e) => updateFunding("deductible", e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">CMS 4 (Insured Name)</label>
                        <input type="text" className="form-input" value={funding.cms4} onChange={(e) => updateFunding("cms4", e.target.value)} />
                      </div>
                    </div>

                    {/* Max by total auth | Max value | Rendering Supervisor 2 | Box 11C — 4 col */}
                    <div className="form-grid form-grid--4col">
                      <div className="form-group">
                        <label className="form-label">Max by total auth</label>
                        <div className="custom-select-box">
                          <select className="form-select" value={funding.maxByTotalAuth} onChange={(e) => updateFunding("maxByTotalAuth", e.target.value)}>
                            <option value="">--Select--</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Max by total auth value (hours)</label>
                        <input type="text" className="form-input" placeholder="Enter total auth" value={funding.maxByTotalAuthValue} onChange={(e) => updateFunding("maxByTotalAuthValue", e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Rendering Supervisor 2</label>
                        <div className="custom-select-box">
                          <select className="form-select" value={funding.renderingSupervisor2} onChange={(e) => updateFunding("renderingSupervisor2", e.target.value)}>
                            <option value="">--Select--</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Box 11C</label>
                        <input type="text" className="form-input" value={funding.box11c} onChange={(e) => updateFunding("box11c", e.target.value)} />
                      </div>
                    </div>

                    {/* Signature Required | Acting Supervisor — 2 col */}
                    <div className="form-grid form-grid--2col">
                      <div className="form-group">
                        <label className="form-label">Is Signature Required in CMS Box 13</label>
                        <div className="radio-group">
                          <label className="radio-label">
                            <input type="radio" name="signatureRequired" value="yes" checked={funding.signatureRequired === "yes"} onChange={() => updateFunding("signatureRequired", "yes")} />
                            <span className="radio-custom" />
                            Yes
                          </label>
                          <label className="radio-label">
                            <input type="radio" name="signatureRequired" value="no" checked={funding.signatureRequired === "no"} onChange={() => updateFunding("signatureRequired", "no")} />
                            <span className="radio-custom" />
                            No
                          </label>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Acting Supervisor</label>
                        <div className="custom-select-box">
                          <select className="form-select" value={funding.actingSupervisor} onChange={(e) => updateFunding("actingSupervisor", e.target.value)}>
                            <option value="">--Select--</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ══════════════════════════════════════════
                TAB: AUTH SERVICES
            ══════════════════════════════════════════ */}
            {activeTab === "auth-services" && (
              <div className="tab-panel active" id="tab-auth-services">
                <div className="flex-end mb-3">
                  <button className="btn-cancel">+ Add</button>
                </div>
                <div className="tableScroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Service Type - Service Sub...</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>CPT - Service Code</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan={4} style={{ textAlign: "center", padding: "36px 14px", color: "#a0aec0" }}>
                          No items to display
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="pagination-bar">
                  <div className="pagination-left">
                    <button className="page-btn first">«</button>
                    <button className="page-btn prev">‹</button>
                    <div className="page-numbers" />
                    <button className="page-btn next">›</button>
                    <button className="page-btn last">»</button>
                  </div>
                  <div className="pagination-right">
                    <span className="item-range">No items to display</span>
                  </div>
                </div>
                <div className="flex-start mt-3">
                  <button className="btn btn-primary">Import</button>
                </div>
              </div>
            )}

            {/* ══════════════════════════════════════════
                TAB: CLIENT GUARANTOR
            ══════════════════════════════════════════ */}
            {activeTab === "client-guarantor" && (
              <div className="tab-panel active" id="tab-client-guarantor">
                {/* Table */}
                <div className="tableScroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Location</th>
                        <th>Default Location</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan={5} style={{ textAlign: "center", padding: "36px 14px", color: "#a0aec0" }}>
                          No items to display
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="pagination-bar">
                  <div className="pagination-left">
                    <button className="page-btn first">«</button>
                    <button className="page-btn prev">‹</button>
                    <div className="page-numbers" />
                    <button className="page-btn next">›</button>
                    <button className="page-btn last">»</button>
                  </div>
                  <div className="pagination-right">
                    <span className="item-range">No items to display</span>
                  </div>
                </div>

                {/* Guarantor Form */}
                <div>
                  <div className="form-grid form-grid--3col mt-3">
                    {/* First Name */}
                    <div className="form-group">
                      <label className="form-label">First Name <span className="required">*</span></label>
                      <input type="text" className="form-input" value={guarantor.firstName} onChange={(e) => updateGuarantor("firstName", e.target.value)} />
                    </div>
                    {/* Last Name */}
                    <div className="form-group">
                      <label className="form-label">Last Name <span className="required">*</span></label>
                      <input type="text" className="form-input" value={guarantor.lastName} onChange={(e) => updateGuarantor("lastName", e.target.value)} />
                    </div>
                    {/* Gender */}
                    <div className="form-group">
                      <label className="form-label">Gender</label>
                      <div className="custom-select-box">
                        <select className="form-select" value={guarantor.gender} onChange={(e) => updateGuarantor("gender", e.target.value)}>
                          <option value="">--Select--</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                    {/* DOB */}
                    <div className="form-group">
                      <label className="form-label">DOB</label>
                      <input type="date" className="form-input form-input--date" value={guarantor.dob} onChange={(e) => updateGuarantor("dob", e.target.value)} />
                    </div>
                    {/* Group No */}
                    <div className="form-group">
                      <label className="form-label">Group No</label>
                      <input type="text" className="form-input" value={guarantor.groupNo} onChange={(e) => updateGuarantor("groupNo", e.target.value)} />
                    </div>
                    {/* Relationship */}
                    <div className="form-group">
                      <label className="form-label">Relationship</label>
                      <div className="custom-select-box">
                        <select className="form-select" value={guarantor.relationship} onChange={(e) => updateGuarantor("relationship", e.target.value)}>
                          <option value="">--Select--</option>
                          <option value="spouse">Spouse</option>
                          <option value="parent">Parent</option>
                          <option value="child">Child</option>
                          <option value="sibling">Sibling</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Guarantor Checkboxes */}
                  <div className="checkbox-grid mb-3">
                    {(
                      [
                        { field: "useInsured",     label: "Use Insured for billing"              },
                        { field: "primaryContact", label: "Primary Contact"                      },
                        { field: "publishMobile",  label: "Publish to Mobile App Client Info"    },
                        { field: "emergencyContact",label: "Emergency Contact"                   },
                      ] as { field: keyof GuarantorForm; label: string }[]
                    ).map(({ field, label }) => (
                      <label key={field} className="checkbox-label">
                        <input type="checkbox" className="form-checkbox" checked={guarantor[field] as boolean} onChange={(e) => updateGuarantor(field, e.target.checked)} />
                        <span className="checkbox-custom" />
                        {label}
                      </label>
                    ))}
                  </div>

                  {/* Location same as client */}
                  <div className="flex-end mb-3">
                    <button type="button" className="btn btn-primary">Location same as client</button>
                  </div>

                  {/* Location fields */}
                  <div className="form-grid form-grid--3col">
                    <div className="form-group">
                      <label className="form-label">Location Name <span className="required">*</span></label>
                      <input type="text" className="form-input" value={guarantor.locationName} onChange={(e) => updateGuarantor("locationName", e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Address1 <span className="required">*</span></label>
                      <input type="text" className="form-input" value={guarantor.address1} onChange={(e) => updateGuarantor("address1", e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Address 2</label>
                      <input type="text" className="form-input" value={guarantor.address2} onChange={(e) => updateGuarantor("address2", e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">State</label>
                      <div className="custom-select-box">
                        <select className="form-select" value={guarantor.state} onChange={(e) => updateGuarantor("state", e.target.value)}>
                          <option value="">--Select--</option>
                          {US_STATES.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">City</label>
                      <input type="text" className="form-input" value={guarantor.city} onChange={(e) => updateGuarantor("city", e.target.value)} />
                    </div>
                    <div className="form-group">{/* spacer */}</div>
                    <div className="form-group">
                      <label className="form-label">Zip Code</label>
                      <input type="text" className="form-input" value={guarantor.zipCode} onChange={(e) => updateGuarantor("zipCode", e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Country Code &amp; Phone Number</label>
                      <div className="flex gap-3">
                        <div className="custom-select-box guarantor-cc-select">
                          <select className="form-select" value={guarantor.countryCode} onChange={(e) => updateGuarantor("countryCode", e.target.value)}>
                            <option value="US+1">US +1</option>
                            <option value="UK+44">UK +44</option>
                            <option value="IN+91">IN +91</option>
                            <option value="CA+1">CA +1</option>
                          </select>
                        </div>
                        <input type="tel" className="form-input" placeholder="Enter 10-digit number" value={guarantor.phone} onChange={(e) => updateGuarantor("phone", e.target.value)} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Alternative Phone Number</label>
                      <input type="tel" className="form-input" placeholder="Enter 10-digit number" value={guarantor.altPhone} onChange={(e) => updateGuarantor("altPhone", e.target.value)} />
                    </div>
                  </div>

                  {/* Location Checkboxes */}
                  <div className="checkbox-grid mb-3">
                    {(
                      [
                        { field: "defaultLocation", label: "Default Location" },
                        { field: "active",          label: "Active"           },
                        { field: "smsReminder",     label: "SMS reminder"     },
                      ] as { field: keyof GuarantorForm; label: string }[]
                    ).map(({ field, label }) => (
                      <label key={field} className="checkbox-label">
                        <input type="checkbox" className="form-checkbox" checked={guarantor[field] as boolean} onChange={(e) => updateGuarantor(field, e.target.checked)} />
                        <span className="checkbox-custom" />
                        {label}
                      </label>
                    ))}
                  </div>

                  {/* Notes */}
                  <div className="form-group form-group--full mb-3">
                    <label className="form-label">Notes</label>
                    <textarea className="form-textarea" rows={4} value={guarantor.notes} onChange={(e) => updateGuarantor("notes", e.target.value)} />
                  </div>

                  {/* Form action buttons */}
                  <div className="flex-end filter-actions">
                    <button type="button" className="btn btn-primary">Save</button>
                    <button type="button" className="btn-cancel" onClick={() => setGuarantor(defaultGuarantor)}>Clear</button>
                    <button type="button" className="btn btn-danger">Close</button>
                  </div>
                </div>
              </div>
            )}

            {/* ══════════════════════════════════════════
                TAB: RELATED FILES
            ══════════════════════════════════════════ */}
            {activeTab === "related-files" && (
              <div className="tab-panel active" id="tab-related-files">
                <div className="card">
                  {/* Row 1: File Category | Funding Source | Name */}
                  <div className="form-grid form-grid--3col">
                    <div className="form-group">
                      <label className="form-label">File Category <span className="required">*</span></label>
                      <div className="custom-select-box">
                        <select className="form-select" value={relatedFile.fileCategory} onChange={(e) => updateRelatedFile("fileCategory", e.target.value)}>
                          <option value="">--Select--</option>
                          <option>Medical Records</option>
                          <option>Authorization</option>
                          <option>Insurance</option>
                          <option>Assessment</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Funding Source</label>
                      <div className="custom-select-box">
                        <select className="form-select" value={relatedFile.fundingSource} onChange={(e) => updateRelatedFile("fundingSource", e.target.value)}>
                          <option value="">--Select--</option>
                          <option>Aetna</option>
                          <option>Blue Cross</option>
                          <option>Medicaid</option>
                          <option>Medicare</option>
                          <option>United Health</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Name <span className="required">*</span></label>
                      <input type="text" className="form-input" value={relatedFile.name} onChange={(e) => updateRelatedFile("name", e.target.value)} />
                    </div>
                  </div>

                  {/* Row 2: Description | Expiry Date */}
                  <div className="form-grid form-grid--2col">
                    <div className="form-group">
                      <label className="form-label">Description</label>
                      <input type="text" className="form-input" value={relatedFile.description} onChange={(e) => updateRelatedFile("description", e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Expiry Date</label>
                      <input type="date" className="form-input form-input--date" value={relatedFile.expiryDate} onChange={(e) => updateRelatedFile("expiryDate", e.target.value)} />
                    </div>
                  </div>

                  {/* Upload Document */}
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Upload Document</label>
                      <div className="flex">
                        <button type="button" className="btn-cancel" onClick={() => rfFileInputRef.current?.click()}>Select files...</button>
                        <input type="file" ref={rfFileInputRef} style={{ display: "none" }} accept=".pdf,.docx,.txt,.html,.jpg,.jpeg,.png,.gif,.mp4,.mov,.wmv,.avi,.flv,.xls,.xlsx" multiple onChange={handleRfFileChange} />
                      </div>
                      <p className="hint">
                        You can only upload PDF, DOCX, TXT, HTML, JPG, JPEG, PNG, GIF, MP4, MOV, WMV, AVI, FLV, XLS, XLSX files.<br />
                        PDF files that are 20mb or smaller will have the option to publish to the client's profile "Client Info" in Mobile-App
                      </p>
                    </div>
                    <div className="form-group">
                      <span>Download&nbsp;{rfFileName || "No File Uploaded"}</span>
                    </div>
                  </div>

                  {/* Form action buttons */}
                  <div className="flex-end filter-actions">
                    <button type="button" className="btn btn-primary">Save</button>
                    <button type="button" className="btn btn-danger">Close</button>
                  </div>
                </div>
              </div>
            )}

            {/* ══════════════════════════════════════════
                TAB: CUSTOM PROPERTIES
            ══════════════════════════════════════════ */}
            {activeTab === "custom-properties" && (
              <div className="tab-panel active" id="tab-custom-properties">
                <div className="flex-end mb-3">
                  <button type="button" className="btn btn-primary">Published To Mobile</button>
                </div>
                <div className="flex-direction-column">
                  <div className="row-column">
                    <label>Staffing Exemptions:5434</label>
                    <input type="text" className="form-input" value={customProps.staffingExemptions} onChange={(e) => updateCustomProps("staffingExemptions", e.target.value)} />
                  </div>
                  <div className="row-column">
                    <label>Telehealth participant</label>
                    <div className="custom-select-box w-100">
                      <select className="form-select" value={customProps.telehealth} onChange={(e) => updateCustomProps("telehealth", e.target.value)}>
                        <option value="">--Select--</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                  </div>
                  <div className="row-column">
                    <label>Allergy to Peanuts</label>
                    <div className="custom-select-box w-100">
                      <select className="form-select" value={customProps.allergyPeanuts} onChange={(e) => updateCustomProps("allergyPeanuts", e.target.value)}>
                        <option value="">--Select--</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                  </div>
                  <div className="row-column align-items-start">
                    <label>Other Info</label>
                    <textarea className="form-textarea w-100" rows={4} value={customProps.otherInfo} onChange={(e) => updateCustomProps("otherInfo", e.target.value)} />
                  </div>
                  <div className="row-column align-items-start">
                    <label>Speech Info</label>
                    <textarea className="form-textarea w-100" rows={4} value={customProps.speechInfo} onChange={(e) => updateCustomProps("speechInfo", e.target.value)} />
                  </div>
                  <div className="row-column align-items-start">
                    <label>PT Info</label>
                    <textarea className="form-textarea w-100" rows={4} value={customProps.ptInfo} onChange={(e) => updateCustomProps("ptInfo", e.target.value)} />
                  </div>
                  <div className="row-column">
                    <label>yati singh 23</label>
                    <input type="text" className="form-input" value={customProps.yatiSingh23} onChange={(e) => updateCustomProps("yatiSingh23", e.target.value)} />
                  </div>
                  <div className="row-column">
                    <label>mom phone #</label>
                    <input type="text" className="form-input" value={customProps.momPhone} onChange={(e) => updateCustomProps("momPhone", e.target.value)} />
                  </div>
                  <div className="row-column">
                    <label>hijukki</label>
                    <input type="text" className="form-input" value={customProps.hijukki} onChange={(e) => updateCustomProps("hijukki", e.target.value)} />
                  </div>
                  <div className="row-column">
                    <label>Intake filled out?</label>
                    <div className="custom-select-box w-100">
                      <select className="form-select" value={customProps.intakeFilled} onChange={(e) => updateCustomProps("intakeFilled", e.target.value)}>
                        <option value="">---Select--</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                  </div>
                  <div className="row-column align-items-start">
                    <label>Dad Name</label>
                    <textarea className="form-textarea w-100" rows={4} value={customProps.dadName} onChange={(e) => updateCustomProps("dadName", e.target.value)} />
                  </div>
                  <div className="row-column align-items-start">
                    <label>Mom Name</label>
                    <textarea className="form-textarea w-100" rows={4} value={customProps.momName} onChange={(e) => updateCustomProps("momName", e.target.value)} />
                  </div>
                  <div className="row-column">
                    <label>Dad Phone #</label>
                    <input type="text" className="form-input" value={customProps.dadPhone} onChange={(e) => updateCustomProps("dadPhone", e.target.value)} />
                  </div>
                  <div className="row-column">
                    <label>Nap Time</label>
                    <input type="text" className="form-input" value={customProps.napTime} onChange={(e) => updateCustomProps("napTime", e.target.value)} />
                  </div>
                  <div className="row-column">
                    <label>Parent Present</label>
                    <div className="custom-select-box w-100">
                      <select className="form-select" value={customProps.parentPresent} onChange={(e) => updateCustomProps("parentPresent", e.target.value)}>
                        <option value="">--Select--</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                  </div>
                  <div className="row-column align-items-start">
                    <label>yati singh</label>
                    <textarea className="form-textarea w-100" rows={4} value={customProps.yatiSingh} onChange={(e) => updateCustomProps("yatiSingh", e.target.value)} />
                  </div>
                  <div className="row-column align-items-center">
                    <label>Emplo</label>
                    <label className="checkbox-label w-100">
                      <input type="checkbox" className="form-checkbox" checked={customProps.emplo1} onChange={(e) => updateCustomProps("emplo1", e.target.checked)} />
                      <span className="checkbox-custom" />
                    </label>
                  </div>
                  <div className="row-column">
                    <label>RS 25</label>
                    <div className="custom-select-box w-100">
                      <select className="form-select" value={customProps.rs25} onChange={(e) => updateCustomProps("rs25", e.target.value)}>
                        <option value="">--Select--</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                  </div>
                  <div className="row-column">
                    <label>Emplo</label>
                    <div className="custom-select-box w-100">
                      <select className="form-select" value={customProps.emplo2} onChange={(e) => updateCustomProps("emplo2", e.target.value)}>
                        <option value="">--Select--</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                  </div>
                  <div className="row-column align-items-center">
                    <label>Have License</label>
                    <div className="flex gap-10">
                      <input type="date" className="form-input form-input--date" placeholder="mm/dd/yyyy" value={customProps.haveLicense} onChange={(e) => updateCustomProps("haveLicense", e.target.value)} />
                      <button type="button" className="btn btn-danger date-btn" onClick={() => updateCustomProps("haveLicense", "")}>Clear Date</button>
                    </div>
                  </div>
                </div>

                <div className="flex-end filter-actions">
                  <button type="button" className="btn btn-primary">Save</button>
                  <button type="button" className="btn btn-danger">Close</button>
                </div>
              </div>
            )}

            {/* ══════════════════════════════════════════
                TAB: ASSESSMENTS
            ══════════════════════════════════════════ */}
            {activeTab === "assessments" && (
              <div className="tab-panel active" id="tab-assessments">
                <p className="hint mb-3">
                  MeasurePM is integrated with the following assessments. To activate an assessment for this client please select <strong>enabled</strong> from the dropdown menu beside the assessment name. Note that there is a fee associated with activating any assessment.
                </p>
                <div className="flex-direction-column">
                  {ASSESSMENT_ROWS.map(({ field, label }) => (
                    <div key={field} className="row-column">
                      <label>{label}</label>
                      <div className="custom-select-box w-100">
                        <select className="form-select" value={assessments[field]} onChange={(e) => updateAssessments(field, e.target.value)}>
                          <option value="disabled">Disabled</option>
                          <option value="enabled">Enabled</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="save-label mt-3">
                  Note that if the site flag for the assessment is not turned on you will be unable to enable the assessment. In this case, please contact your site administrator for more details.
                </p>
                <div className="flex-end filter-actions">
                  <button type="button" className="btn btn-primary" onClick={() => onSave?.({ bio, location, authHeader, funding, guarantor, relatedFile, customProps, assessments })}>Save</button>
                  <button type="button" className="btn btn-danger" onClick={resetAndClose}>Close</button>
                </div>
              </div>
            )}

          </div>
          {/* end .modal-body-inner */}
        </div>
        {/* end .modal-body */}

        {/* ════ FOOTER ════ */}
        <div className="modal-footer">
          <button className="btn btn-danger" onClick={resetAndClose}>Close</button>
          <button className="btn btn-primary" onClick={handleSave}>Save</button>
        </div>

      </div>
    </div>
  );
};

export default AddClientModal;
