import React, { useState, useRef } from "react";
import "../../../src/styles/css/addClientModal.css";
import { toast } from "react-toastify";

// If using react-toastify
// ─── Types ────────────────────────────────────────────────────────────────────

type MainTab = "client-biography" | "auth";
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
  box11c: string;
  signatureRequired: "yes" | "no";
  actingSupervisor: string;
   renderingSupervisor2: string;
}

interface ValidationErrors {
  [key: string]: string;
}

// ─── Default State ─────────────────────────────────────────────────────────────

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
  box11c: "",
  signatureRequired: "yes",
  actingSupervisor: "",
   renderingSupervisor2: "", 
};

// ─── Props ─────────────────────────────────────────────────────────────────────

interface Props {
  open: boolean;
  onClose: () => void;
  onSave?: (data: {
    bio: BiographyForm;
    authHeader: AuthHeaderForm;
    funding: FundingSourceForm;
  }) => void;
}

// ─── Component ─────────────────────────────────────────────────────────────────

const AddClientModal: React.FC<Props> = ({ open, onClose, onSave }) => {
  // ── Tab state
  const [activeTab, setActiveTab] = useState<MainTab>("client-biography");
  const [authSubTab, setAuthSubTab] = useState<AuthSubTab>("auth-header");

  // ── Form state
  const [bio, setBio] = useState<BiographyForm>(defaultBio);
  const [authHeader, setAuthHeader] = useState<AuthHeaderForm>(defaultAuthHeader);
  const [funding, setFunding] = useState<FundingSourceForm>(defaultFunding);

  // ── Avatar
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  // ── Auth file upload
  const authFileInputRef = useRef<HTMLInputElement>(null);
  const [authFileName, setAuthFileName] = useState<string>("");

  // ── Validation errors
  const [bioErrors, setBioErrors] = useState<ValidationErrors>({});
  const [authErrors, setAuthErrors] = useState<ValidationErrors>({});
  const [fundingErrors, setFundingErrors] = useState<ValidationErrors>({});

  // ─── Field update helpers ─────────────────────────────────────────────────────

  const updateBio = (field: keyof BiographyForm, value: string | boolean) => {
    setBio((prev) => ({ ...prev, [field]: value }));
    if (bioErrors[field]) {
      setBioErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const updateAuthHeader = (field: keyof AuthHeaderForm, value: string) => {
    setAuthHeader((prev) => ({ ...prev, [field]: value }));
    if (authErrors[field]) {
      setAuthErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const updateFunding = (
    field: keyof FundingSourceForm,
    value: string | boolean
  ) => {
    setFunding((prev) => ({ ...prev, [field]: value }));
    if (fundingErrors[field]) {
      setFundingErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // ─── File handlers ────────────────────────────────────────────────────────────

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setAvatarUrl(URL.createObjectURL(file));
  };

  const handleAuthFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setAuthFileName(file.name);
  };

  // ─── Validation ───────────────────────────────────────────────────────────────

  const validateBio = (): boolean => {
    const errors: ValidationErrors = {};
    if (!bio.firstName.trim()) errors.firstName = "Required";
    if (!bio.lastName.trim()) errors.lastName = "Required";
    if (!bio.gender) errors.gender = "Required";
    if (!bio.language) errors.language = "Required";
    if (!bio.dob) errors.dob = "Required";
    if (!bio.zoneName) errors.zoneName = "Required";
    if (!bio.status) errors.status = "Required";
    setBioErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateAuthHeader = (): boolean => {
    const errors: ValidationErrors = {};
    if (!authHeader.description.trim()) errors.description = "Required";
    if (!authHeader.onsetDate) errors.onsetDate = "Required";
    if (!authHeader.diagnosis1.trim()) errors.diagnosis1 = "Required";
    if (!authHeader.treatmentType) errors.treatmentType = "Required";
    if (!authHeader.authStatus) errors.authStatus = "Required";
    setAuthErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateFunding = (): boolean => {
    const errors: ValidationErrors = {};
    if (!funding.fundingSource) errors.fundingSource = "Required";
    if (!funding.insuranceId.trim()) errors.insuranceId = "Required";
    if (!funding.authNumber.trim()) errors.authNumber = "Required";
    if (!funding.startDate) errors.startDate = "Required";
    if (!funding.endDate) errors.endDate = "Required";
    if (!funding.renderingSupervisor) errors.renderingSupervisor = "Required";
    if (!funding.authType) errors.authType = "Required";
    setFundingErrors(errors);
    return Object.keys(errors).length === 0;
  };


const handleTabSwitch = (tab: MainTab) => {
  if (activeTab === "client-biography" && tab !== "client-biography") {
    // if (!validateBio()) {
    //   toast.warning("Please fill required fields before proceeding");
    //   return;
    // }
  }
  setActiveTab(tab);
};

  // ─── Save ─────────────────────────────────────────────────────────────────────

  // const handleSave = () => {
  //   const bioOk = validateBio();
  //   const authOk = validateAuthHeader();
  //   const fundOk = validateFunding();

  //   if (!bioOk) {
  //     setActiveTab("client-biography");
  //     return;
  //   }
  //   if (!authOk) {
  //     setActiveTab("auth");
  //     setAuthSubTab("auth-header");
  //     return;
  //   }
  //   if (!fundOk) {
  //     setActiveTab("auth");
  //     setAuthSubTab("funding-source");
  //     return;
  //   }

  //   onSave?.({ bio, authHeader, funding });
  //   resetAndClose();
  // };

  // ─── Reset & Close ────────────────────────────────────────────────────────────

  const resetAndClose = () => {
    setBio(defaultBio);
    setAuthHeader(defaultAuthHeader);
    setFunding(defaultFunding);
    setAvatarUrl(null);
    setAuthFileName("");
    setBioErrors({});
    setAuthErrors({});
    setFundingErrors({});
    setActiveTab("client-biography");
    setAuthSubTab("auth-header");
    onClose();
  };

  // ─── Utility ──────────────────────────────────────────────────────────────────

  /** Appends error CSS class when a field has a validation error */
  const errCls = (err?: string) => (err ? " form-input--error" : "");

  if (!open) return null;

  // ─── Render ───────────────────────────────────────────────────────────────────

  return (
    <div className="modal-backdrop" id="addClientModalBackdrop">
      <div className="modal modal--large" id="addClientModal">

        {/* ════ HEADER ════ */}
        <div className="modal-header modal-header--blue">
          <h3 className="modal-title">Client Details:</h3>
          <button className="modal-close-btn" id="addClientModalClose" onClick={resetAndClose}>
            ✕
          </button>
        </div>

        {/* ════ MAIN TABS ════ */}
        <div className="modal-tabs-wrapper">
          <div className="modal-tabs" id="addClientTabs">
            <button
              className={`modal-tab${activeTab === "client-biography" ? " active" : ""}`}
              onClick={() => handleTabSwitch("client-biography")}
            >
              Client Biography
            </button>
            <button
              className={`modal-tab${activeTab === "auth" ? " active" : ""}`}
              onClick={() => handleTabSwitch("auth")}
            >
              Auth
            </button>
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
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            borderRadius: "50%",
                          }}
                        />
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="48"
                          height="48"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#aab0bc"
                          strokeWidth="1.5"
                        >
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      )}
                    </div>
                    <input
                      type="file"
                      ref={avatarInputRef}
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={handleAvatarChange}
                    />
                    <button
                      className="btn-upload"
                      onClick={() => avatarInputRef.current?.click()}
                    >
                      Upload
                    </button>
                  </div>

                  {/* Form Fields */}
                  <div style={{ flex: 1 }}>
                    <div className="form-grid form-grid--3col">

                      {/* Prefix */}
                      <div className="form-group">
                        <label className="form-label">Prefix</label>
                        <input
                          type="text"
                          className="form-input"
                          value={bio.prefix}
                          onChange={(e) => updateBio("prefix", e.target.value)}
                        />
                      </div>

                      {/* First Name */}
                      <div className="form-group">
                        <label className="form-label">
                          First Name <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          className={`form-input${errCls(bioErrors.firstName)}`}
                          value={bio.firstName}
                          onChange={(e) => updateBio("firstName", e.target.value)}
                        />
                        {bioErrors.firstName && (
                          <span className="field-error">{bioErrors.firstName}</span>
                        )}
                      </div>

                      {/* Middle Name */}
                      <div className="form-group">
                        <label className="form-label">Middle Name</label>
                        <input
                          type="text"
                          className="form-input"
                          value={bio.middleName}
                          onChange={(e) => updateBio("middleName", e.target.value)}
                        />
                      </div>

                      {/* Last Name */}
                      <div className="form-group">
                        <label className="form-label">
                          Last Name <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          className={`form-input${errCls(bioErrors.lastName)}`}
                          value={bio.lastName}
                          onChange={(e) => updateBio("lastName", e.target.value)}
                        />
                        {bioErrors.lastName && (
                          <span className="field-error">{bioErrors.lastName}</span>
                        )}
                      </div>

                      {/* Suffix */}
                      <div className="form-group">
                        <label className="form-label">Suffix</label>
                        <input
                          type="text"
                          className="form-input"
                          value={bio.suffix}
                          onChange={(e) => updateBio("suffix", e.target.value)}
                        />
                      </div>

                      {/* Gender */}
                      <div className="form-group">
                        <label className="form-label">
                          Gender <span className="required">*</span>
                        </label>
                        <div className="custom-select-box">
                          <select
                            className={`form-select${errCls(bioErrors.gender)}`}
                            value={bio.gender}
                            onChange={(e) => updateBio("gender", e.target.value)}
                          >
                            <option value="">--Select--</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        {bioErrors.gender && (
                          <span className="field-error">{bioErrors.gender}</span>
                        )}
                      </div>

                      {/* Language */}
                      <div className="form-group">
                        <label className="form-label">
                          Language <span className="required">*</span>
                        </label>
                        <div className="custom-select-box">
                          <select
                            className={`form-select${errCls(bioErrors.language)}`}
                            value={bio.language}
                            onChange={(e) => updateBio("language", e.target.value)}
                          >
                            <option value="">--Select--</option>
                            <option value="english">English</option>
                            <option value="spanish">Spanish</option>
                            <option value="french">French</option>
                            <option value="albanian">Albanian</option>
                          </select>
                        </div>
                        {bioErrors.language && (
                          <span className="field-error">{bioErrors.language}</span>
                        )}
                      </div>

                      {/* DOB */}
                      <div className="form-group">
                        <label className="form-label">
                          DOB <span className="required">*</span>
                        </label>
                        <input
                          type="date"
                          className={`form-input form-input--date${errCls(bioErrors.dob)}`}
                          value={bio.dob}
                          onChange={(e) => updateBio("dob", e.target.value)}
                        />
                        {bioErrors.dob && (
                          <span className="field-error">{bioErrors.dob}</span>
                        )}
                      </div>

                      {/* External Id */}
                      <div className="form-group">
                        <label className="form-label">External Id</label>
                        <input
                          type="text"
                          className="form-input"
                          value={bio.externalId}
                          onChange={(e) => updateBio("externalId", e.target.value)}
                        />
                      </div>

                      {/* Email */}
                      <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          className="form-input"
                          placeholder="e.g. myname@example.net"
                          value={bio.email}
                          onChange={(e) => updateBio("email", e.target.value)}
                        />
                      </div>

                      {/* Additional Email */}
                      <div className="form-group">
                        <label className="form-label">Additional Email</label>
                        <input
                          type="email"
                          className="form-input"
                          placeholder="e.g. myname@example.net"
                          value={bio.additionalEmail}
                          onChange={(e) => updateBio("additionalEmail", e.target.value)}
                        />
                      </div>

                      {/* Zone Name */}
                      <div className="form-group">
                        <label className="form-label">
                          Zone Name <span className="required">*</span>
                        </label>
                        <div className="custom-select-box">
                          <select
                            className={`form-select${errCls(bioErrors.zoneName)}`}
                            value={bio.zoneName}
                            onChange={(e) => updateBio("zoneName", e.target.value)}
                          >
                            <option value="">--Select--</option>
                            <option value="hotspot">Hotspot Zone</option>
                            <option value="red">Red Zone</option>
                            <option value="blue">Blue Zone</option>
                          </select>
                        </div>
                        {bioErrors.zoneName && (
                          <span className="field-error">{bioErrors.zoneName}</span>
                        )}
                      </div>

                    </div>

                    {/* Notification Supervisor — full width */}
                    <div className="form-group form-group--full">
                      <label className="form-label">Notification Supervisor</label>
                      <input
                        type="text"
                        className="form-input"
                        value={bio.notificationSupervisor}
                        onChange={(e) =>
                          updateBio("notificationSupervisor", e.target.value)
                        }
                      />
                    </div>

                    {/* Status + Notes */}
                    <div className="form-grid form-grid--status-notes">
                      <div className="form-group">
                        <label className="form-label">
                          Status <span className="required">*</span>
                        </label>
                        <div className="custom-select-box">
                          <select
                            className={`form-select${errCls(bioErrors.status)}`}
                            value={bio.status}
                            onChange={(e) => updateBio("status", e.target.value)}
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                          </select>
                        </div>
                        {bioErrors.status && (
                          <span className="field-error">{bioErrors.status}</span>
                        )}
                      </div>
                      <div className="form-group">
                        <label className="form-label">Notes</label>
                        <textarea
                          className="form-textarea"
                          rows={4}
                          value={bio.notes}
                          onChange={(e) => updateBio("notes", e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Checkboxes */}
                    <div className="checkbox-grid">
                      {(
                        [
                          { field: "createLogin", label: "Create Login" },
                          { field: "internalClient", label: "Internal Client" },
                          { field: "enableClientSms", label: "Enable Client SMS" },
                          { field: "active", label: "Active" },
                          { field: "soapNoteDownload", label: "Soap Note Download" },
                        ] as { field: keyof BiographyForm; label: string }[]
                      ).map(({ field, label }) => (
                        <label key={field} className="checkbox-label">
                          <input
                            type="checkbox"
                            className="form-checkbox"
                            checked={bio[field] as boolean}
                            onChange={(e) => updateBio(field, e.target.checked)}
                          />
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
                TAB: AUTH
            ══════════════════════════════════════════ */}
            {activeTab === "auth" && (
              <div className="tab-panel active" id="tab-auth">

                {/* Auth Sub-Tabs */}
                <div className="subtabs-wrapper">
                  <button
                    className={`subtab-item${authSubTab === "auth-header" ? " active" : ""}`}
                    onClick={() => setAuthSubTab("auth-header")}
                  >
                    Auth Header
                  </button>
                  <button
                    className={`subtab-item${authSubTab === "funding-source" ? " active" : ""}`}
                    onClick={() => setAuthSubTab("funding-source")}
                  >
                    Funding Source
                  </button>
                </div>

                {/* ── SUB-TAB: AUTH HEADER ── */}
                {authSubTab === "auth-header" && (
                  <div className="auth-subtab-panel card active" id="subtab-auth-header">
                    <div className="form-grid form-grid--3col">

                      {/* Description */}
                      <div className="form-group">
                        <label className="form-label">
                          Description <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          className={`form-input${errCls(authErrors.description)}`}
                          value={authHeader.description}
                          onChange={(e) => updateAuthHeader("description", e.target.value)}
                        />
                        {authErrors.description && (
                          <span className="field-error">{authErrors.description}</span>
                        )}
                      </div>

                      {/* Onset Date */}
                      <div className="form-group">
                        <label className="form-label">
                          Onset Date <span className="required">*</span>
                        </label>
                        <input
                          type="date"
                          className={`form-input form-input--date${errCls(authErrors.onsetDate)}`}
                          value={authHeader.onsetDate}
                          onChange={(e) => updateAuthHeader("onsetDate", e.target.value)}
                        />
                        {authErrors.onsetDate && (
                          <span className="field-error">{authErrors.onsetDate}</span>
                        )}
                      </div>

                      {/* Diagnosis 1 */}
                      <div className="form-group">
                        <label className="form-label">
                          Diagnosis 1 <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          className={`form-input${errCls(authErrors.diagnosis1)}`}
                          value={authHeader.diagnosis1}
                          onChange={(e) => updateAuthHeader("diagnosis1", e.target.value)}
                        />
                        {authErrors.diagnosis1 && (
                          <span className="field-error">{authErrors.diagnosis1}</span>
                        )}
                      </div>

                      {/* Diagnosis 2 */}
                      <div className="form-group">
                        <label className="form-label">Diagnosis 2</label>
                        <input
                          type="text"
                          className="form-input"
                          value={authHeader.diagnosis2}
                          onChange={(e) => updateAuthHeader("diagnosis2", e.target.value)}
                        />
                      </div>

                      {/* Diagnosis 3 */}
                      <div className="form-group">
                        <label className="form-label">Diagnosis 3</label>
                        <input
                          type="text"
                          className="form-input"
                          value={authHeader.diagnosis3}
                          onChange={(e) => updateAuthHeader("diagnosis3", e.target.value)}
                        />
                      </div>

                      {/* Diagnosis 4 */}
                      <div className="form-group">
                        <label className="form-label">Diagnosis 4</label>
                        <input
                          type="text"
                          className="form-input"
                          value={authHeader.diagnosis4}
                          onChange={(e) => updateAuthHeader("diagnosis4", e.target.value)}
                        />
                      </div>

                      {/* Treatment Type */}
                      <div className="form-group">
                        <label className="form-label">
                          Treatment Type <span className="required">*</span>
                        </label>
                        <div className="custom-select-box">
                          <select
                            className={`form-select${errCls(authErrors.treatmentType)}`}
                            value={authHeader.treatmentType}
                            onChange={(e) =>
                              updateAuthHeader("treatmentType", e.target.value)
                            }
                          >
                            <option value="">--Select--</option>
                            <option value="aba">ABA</option>
                            <option value="speech">Speech</option>
                            <option value="occupational">Occupational</option>
                          </select>
                        </div>
                        {authErrors.treatmentType && (
                          <span className="field-error">{authErrors.treatmentType}</span>
                        )}
                      </div>

                      {/* Auth Status */}
                      <div className="form-group">
                        <label className="form-label">
                          Auth Status <span className="required">*</span>
                        </label>
                        <div className="custom-select-box">
                          <select
                            className={`form-select${errCls(authErrors.authStatus)}`}
                            value={authHeader.authStatus}
                            onChange={(e) =>
                              updateAuthHeader("authStatus", e.target.value)
                            }
                          >
                            <option value="">--Select--</option>
                            <option value="active">Active</option>
                            <option value="pending">Pending</option>
                            <option value="expired">Expired</option>
                            <option value="denied">Denied</option>
                          </select>
                        </div>
                        {authErrors.authStatus && (
                          <span className="field-error">{authErrors.authStatus}</span>
                        )}
                      </div>

                      {/* Notes */}
                      <div className="form-group">
                        <label className="form-label">Notes</label>
                        <input
                          type="text"
                          className="form-input"
                          value={authHeader.notes}
                          onChange={(e) => updateAuthHeader("notes", e.target.value)}
                        />
                      </div>

                      {/* Referring Physician NPI */}
                      <div className="form-group">
                        <label className="form-label">Referring Physician NPI</label>
                        <input
                          type="text"
                          className="form-input"
                          value={authHeader.referringPhysicianNpi}
                          onChange={(e) =>
                            updateAuthHeader("referringPhysicianNpi", e.target.value)
                          }
                        />
                      </div>

                      {/* Referring Physician First Name */}
                      <div className="form-group">
                        <label className="form-label">
                          Referring Physician First Name
                        </label>
                        <input
                          type="text"
                          className="form-input"
                          value={authHeader.referringPhysicianFirst}
                          onChange={(e) =>
                            updateAuthHeader("referringPhysicianFirst", e.target.value)
                          }
                        />
                      </div>

                      {/* Referring Physician Middle Name */}
                      <div className="form-group">
                        <label className="form-label">
                          Referring Physician Middle Name
                        </label>
                        <input
                          type="text"
                          className="form-input"
                          value={authHeader.referringPhysicianMiddle}
                          onChange={(e) =>
                            updateAuthHeader("referringPhysicianMiddle", e.target.value)
                          }
                        />
                      </div>

                      {/* Referring Physician Last Name */}
                      <div className="form-group">
                        <label className="form-label">
                          Referring Physician Last Name
                        </label>
                        <input
                          type="text"
                          className="form-input"
                          value={authHeader.referringPhysicianLast}
                          onChange={(e) =>
                            updateAuthHeader("referringPhysicianLast", e.target.value)
                          }
                        />
                      </div>

                      {/* Client Approved Hours */}
                      <div className="form-group">
                        <label className="form-label">Client Approved Hours</label>
                        <input
                          type="text"
                          className="form-input"
                          value={authHeader.clientApprovedHours}
                          onChange={(e) =>
                            updateAuthHeader("clientApprovedHours", e.target.value)
                          }
                        />
                      </div>

                      {/* Referral Date */}
                      <div className="form-group">
                        <label className="form-label">Referral Date</label>
                        <input
                          type="date"
                          className="form-input form-input--date"
                          value={authHeader.referralDate}
                          onChange={(e) =>
                            updateAuthHeader("referralDate", e.target.value)
                          }
                        />
                      </div>

                      {/* Auth Submitted Date */}
                      <div className="form-group">
                        <label className="form-label">Auth Submitted Date</label>
                        <input
                          type="date"
                          className="form-input form-input--date"
                          value={authHeader.authSubmittedDate}
                          onChange={(e) =>
                            updateAuthHeader("authSubmittedDate", e.target.value)
                          }
                        />
                      </div>

                      {/* Use Insured for Billing */}
                      <div className="form-group">
                        <label className="form-label">Use Insured for Billing</label>
                        <div className="custom-select-box">
                          <select
                            className="form-select"
                            value={authHeader.useInsuredForBilling}
                            onChange={(e) =>
                              updateAuthHeader("useInsuredForBilling", e.target.value)
                            }
                          >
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
                          <select
                            className="form-select"
                            value={authHeader.caseManager}
                            onChange={(e) =>
                              updateAuthHeader("caseManager", e.target.value)
                            }
                          >
                            <option value="">--Select--</option>
                          </select>
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {/* ── SUB-TAB: FUNDING SOURCE ── */}
                {authSubTab === "funding-source" && (
                  <div
                    className="auth-subtab-panel card active"
                    id="subtab-funding-source"
                  >
                    {/* Row 1 — 3 col */}
                    <div className="form-grid form-grid--3col">

                      {/* Funding Source */}
                      <div className="form-group">
                        <label className="form-label">
                          Funding Source <span className="required">*</span>
                        </label>
                        <div className="custom-select-box">
                          <select
                            className={`form-select${errCls(fundingErrors.fundingSource)}`}
                            value={funding.fundingSource}
                            onChange={(e) =>
                              updateFunding("fundingSource", e.target.value)
                            }
                          >
                            <option value="">--Select--</option>
                            <option value="aetna">Aetna</option>
                            <option value="bluecross">Blue Cross</option>
                            <option value="medicaid">Medicaid</option>
                            <option value="medicare">Medicare</option>
                            <option value="unitedhealth">United Health</option>
                          </select>
                        </div>
                        {fundingErrors.fundingSource && (
                          <span className="field-error">
                            {fundingErrors.fundingSource}
                          </span>
                        )}
                      </div>

                      {/* Insurance Id */}
                      <div className="form-group">
                        <label className="form-label">
                          Insurance Id <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          className={`form-input${errCls(fundingErrors.insuranceId)}`}
                          value={funding.insuranceId}
                          onChange={(e) =>
                            updateFunding("insuranceId", e.target.value)
                          }
                        />
                        {fundingErrors.insuranceId && (
                          <span className="field-error">{fundingErrors.insuranceId}</span>
                        )}
                      </div>

                      {/* Auth Number */}
                      <div className="form-group">
                        <label className="form-label">
                          Auth Number <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          className={`form-input${errCls(fundingErrors.authNumber)}`}
                          value={funding.authNumber}
                          onChange={(e) =>
                            updateFunding("authNumber", e.target.value)
                          }
                        />
                        {fundingErrors.authNumber && (
                          <span className="field-error">{fundingErrors.authNumber}</span>
                        )}
                      </div>

                      {/* Start Date */}
                      <div className="form-group">
                        <label className="form-label">
                          Start Date <span className="required">*</span>
                        </label>
                        <input
                          type="date"
                          className={`form-input form-input--date${errCls(fundingErrors.startDate)}`}
                          value={funding.startDate}
                          onChange={(e) => updateFunding("startDate", e.target.value)}
                        />
                        {fundingErrors.startDate && (
                          <span className="field-error">{fundingErrors.startDate}</span>
                        )}
                      </div>

                      {/* End Date */}
                      <div className="form-group">
                        <label className="form-label">
                          End Date <span className="required">*</span>
                        </label>
                        <input
                          type="date"
                          className={`form-input form-input--date${errCls(fundingErrors.endDate)}`}
                          value={funding.endDate}
                          onChange={(e) => updateFunding("endDate", e.target.value)}
                        />
                        {fundingErrors.endDate && (
                          <span className="field-error">{fundingErrors.endDate}</span>
                        )}
                      </div>

                      {/* CMS 11 */}
                      <div className="form-group">
                        <label className="form-label">CMS 11 (Group No)</label>
                        <input
                          type="text"
                          className="form-input"
                          value={funding.cms11}
                          onChange={(e) => updateFunding("cms11", e.target.value)}
                        />
                      </div>

                      {/* Rendering Supervisor */}
                      <div className="form-group">
                        <label className="form-label">
                          Rendering Supervisor <span className="required">*</span>
                        </label>
                        <div className="custom-select-box">
                          <select
                            className={`form-select${errCls(fundingErrors.renderingSupervisor)}`}
                            value={funding.renderingSupervisor}
                            onChange={(e) =>
                              updateFunding("renderingSupervisor", e.target.value)
                            }
                          >
                            <option value="">--Select--</option>
                          </select>
                        </div>
                        {fundingErrors.renderingSupervisor && (
                          <span className="field-error">
                            {fundingErrors.renderingSupervisor}
                          </span>
                        )}
                      </div>

                      {/* Auth Type */}
                      <div className="form-group">
                        <label className="form-label">
                          Auth Type <span className="required">*</span>
                        </label>
                        <div className="custom-select-box">
                          <select
                            className={`form-select${errCls(fundingErrors.authType)}`}
                            value={funding.authType}
                            onChange={(e) => updateFunding("authType", e.target.value)}
                          >
                            <option value="">--Select--</option>
                            <option value="units">Units</option>
                            <option value="hours">Hours</option>
                            <option value="visits">Visits</option>
                          </select>
                        </div>
                        {fundingErrors.authType && (
                          <span className="field-error">{fundingErrors.authType}</span>
                        )}
                      </div>

                      {/* Upload Auth */}
                      <div className="form-group">
                        <label className="form-label">Upload Auth</label>
                        <div className="upload-auth-group">
                          <button
                            type="button"
                            className="btn-file-select"
                            id="authFileBtn"
                            onClick={() => authFileInputRef.current?.click()}
                          >
                            {authFileName || "Select files..."}
                          </button>
                          <button type="button" className="btn-download">
                            Download
                          </button>
                          <input
                            type="file"
                            ref={authFileInputRef}
                            style={{ display: "none" }}
                            multiple
                            onChange={handleAuthFileChange}
                          />
                        </div>
                      </div>

                    </div>

                    {/* Do not validate — full width */}
                    <div className="form-group form-group--full mb-14">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          className="form-checkbox"
                          checked={funding.doNotValidate}
                          onChange={(e) =>
                            updateFunding("doNotValidate", e.target.checked)
                          }
                        />
                        <span className="checkbox-custom" />
                        Do not validate visit against this auth
                      </label>
                    </div>

                    {/* OOPM | MRN — 2 col */}
                    <div className="form-grid form-grid--2col">
                      <div className="form-group">
                        <label className="form-label">OOPM</label>
                        <input
                          type="text"
                          className="form-input"
                          value={funding.oopm}
                          onChange={(e) => updateFunding("oopm", e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">MRN#</label>
                        <input
                          type="text"
                          className="form-input"
                          value={funding.mrn}
                          onChange={(e) => updateFunding("mrn", e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Co Pay | Co Insurance | Deductible | CMS 4 — 4 col */}
                    <div className="form-grid form-grid--4col">
                      <div className="form-group">
                        <label className="form-label">Co Pay</label>
                        <input
                          type="text"
                          className="form-input"
                          value={funding.coPay}
                          onChange={(e) => updateFunding("coPay", e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Co Insurance</label>
                        <input
                          type="text"
                          className="form-input"
                          value={funding.coInsurance}
                          onChange={(e) => updateFunding("coInsurance", e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Deductible</label>
                        <input
                          type="text"
                          className="form-input"
                          value={funding.deductible}
                          onChange={(e) => updateFunding("deductible", e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">CMS 4 (Insured Name)</label>
                        <input
                          type="text"
                          className="form-input"
                          value={funding.cms4}
                          onChange={(e) => updateFunding("cms4", e.target.value)}
                        />
                      </div>
                    </div>

                {/* Max by total auth | Max value | Rendering Supervisor 2 | Box 11C — 4 col */}
<div className="form-grid form-grid--4col">
  <div className="form-group">
    <label className="form-label">Max by total auth</label>
    <div className="custom-select-box">
      <select
        className="form-select"
        value={funding.maxByTotalAuth}
        onChange={(e) => updateFunding("maxByTotalAuth", e.target.value)}
      >
        <option value="">--Select--</option>
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select>
    </div>
  </div>
  <div className="form-group">
    <label className="form-label">Max by total auth value (hours)</label>
    <input
      type="text"
      className="form-input"
      placeholder="Enter total auth"
      value={funding.maxByTotalAuthValue}
      onChange={(e) => updateFunding("maxByTotalAuthValue", e.target.value)}
    />
  </div>
  <div className="form-group">
    <label className="form-label">Rendering Supervisor 2</label>
    <div className="custom-select-box">
      <select
        className="form-select"
        value={funding.renderingSupervisor2}
        onChange={(e) => updateFunding("renderingSupervisor2", e.target.value)}
      >
        <option value="">--Select--</option>
      </select>
    </div>
  </div>
  <div className="form-group">
    <label className="form-label">Box 11C</label>
    <input
      type="text"
      className="form-input"
      value={funding.box11c}
      onChange={(e) => updateFunding("box11c", e.target.value)}
    />
  </div>
</div>
                    {/* Signature Required | Acting Supervisor — 2 col */}
                    <div className="form-grid form-grid--2col">
                      <div className="form-group">
                        <label className="form-label">
                          Is Signature Required in CMS Box 13
                        </label>
                        <div className="radio-group">
                          <label className="radio-label">
                            <input
                              type="radio"
                              name="signatureRequired"
                              value="yes"
                              checked={funding.signatureRequired === "yes"}
                              onChange={() => updateFunding("signatureRequired", "yes")}
                            />
                            <span className="radio-custom" />
                            Yes
                          </label>
                          <label className="radio-label">
                            <input
                              type="radio"
                              name="signatureRequired"
                              value="no"
                              checked={funding.signatureRequired === "no"}
                              onChange={() => updateFunding("signatureRequired", "no")}
                            />
                            <span className="radio-custom" />
                            No
                          </label>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Acting Supervisor</label>
                        <div className="custom-select-box">
                          <select
                            className="form-select"
                            value={funding.actingSupervisor}
                            onChange={(e) =>
                              updateFunding("actingSupervisor", e.target.value)
                            }
                          >
                            <option value="">--Select--</option>
                          </select>
                        </div>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            )}

          </div>
        </div>

        {/* ════ FOOTER ════ */}
        <div className="modal-footer">
          <button className="btn btn-danger" id="addClientCloseBtn" onClick={resetAndClose}>
            Close
          </button>
          <button className="btn btn-primary" id="addClientSaveBtn" >
            Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default AddClientModal;
