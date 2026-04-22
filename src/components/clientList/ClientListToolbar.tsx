import React from "react";

/* ── SVG Icons ──────────────────────────────────────────────────────────── */
const ExcelIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    width="16" height="16">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M8 13h2" /><path d="M14 13h2" />
    <path d="M8 17h2" /><path d="M14 17h2" />
  </svg>
);

const AddIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    width="16" height="16">
    <circle cx="12" cy="12" r="10" />
    <path d="M8 12h8" /><path d="M12 8v8" />
  </svg>
);

const SearchIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    width="14" height="14">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

/* ── Types ─────────────────────────────────────────────────────────────── */

type ClientType = "inactive" | "non-billable";

type ClientListToolbarProps = {
  clientIdSearch: string;
  setClientIdSearch: (value: string) => void;
  clientNameSearch: string;
  setClientNameSearch: (value: string) => void;
  clientTypeFilter: ClientType;
  setClientTypeFilter: (value: ClientType) => void;
  onExport: () => void;
  onAddClient: () => void;
};

/**
 * ClientListToolbar
 * Search inputs, status radio filters, export + add client buttons.
 */
const ClientListToolbar: React.FC<ClientListToolbarProps> = ({
  clientIdSearch,
  setClientIdSearch,
  clientNameSearch,
  setClientNameSearch,
  clientTypeFilter,
  setClientTypeFilter,
  onExport,
  onAddClient,
}) => {
  return (
    <div className="flex-between mt-18">
      {/* ── LEFT ── */}
      <div className="flex gap-3">
        {/* Search: Client ID */}
        <div className="search-bar-wrapper">
          <span className="search-icon"><SearchIcon /></span>
          <input
            type="text"
            id="clientIdSearch"
            className="search-input"
            placeholder="Client ID"
            autoComplete="off"
            value={clientIdSearch}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setClientIdSearch(e.target.value)
            }
          />
          {clientIdSearch && (
            <span className="search-clear" onClick={() => setClientIdSearch("")}>✕</span>
          )}
        </div>

        {/* Search: Client Name */}
        <div className="search-bar-wrapper">
          <span className="search-icon"><SearchIcon /></span>
          <input
            type="text"
            id="clientNameSearch"
            className="search-input"
            placeholder="Client Name"
            autoComplete="off"
            value={clientNameSearch}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setClientNameSearch(e.target.value)
            }
          />
          {clientNameSearch && (
            <span className="search-clear" onClick={() => setClientNameSearch("")}>✕</span>
          )}
        </div>

        {/* Status radio group */}
        <div className="status-filter flex gap-3">
          <span className="status-title">Status</span>
          <div className="flex gap-14 radio-grid">
            <label>
              <input
                type="radio"
                name="clientType"
                value="inactive"
                checked={clientTypeFilter === "inactive"}
                onChange={() => setClientTypeFilter("inactive")}
              />
              {" "}Inactive Clients
            </label>

            <label>
              <input
                type="radio"
                name="clientType"
                value="non-billable"
                checked={clientTypeFilter === "non-billable"}
                onChange={() => setClientTypeFilter("non-billable")}
              />
              {" "}Non-billable Clients
            </label>
          </div>
        </div>
      </div>

      {/* ── RIGHT ── */}
      <div className="flex gap-3 btn-wrapper">
        <button className="export-btn" onClick={onExport}>
          <span className="icon"><ExcelIcon /></span>
          <span>Export to Excel</span>
        </button>

        <button className="btn btn-primary add-client-btn" onClick={onAddClient}>
          <span className="icon"><AddIcon /></span>
          <span>Add Client</span>
        </button>
      </div>
    </div>
  );
};

export default ClientListToolbar;