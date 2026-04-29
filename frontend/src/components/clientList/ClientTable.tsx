import React from "react";
import { ColumnFilter, Client } from "../../hooks/useClientList"; 

/* ── Types ─────────────────────────────────────────────────────────────── */

export type ColumnKey =
  | "tempPatientId"
  | "lastName"
  | "firstName"
  | "phone"
  | "fundingSourceName"
  | "supervisorName"
  | "caseManager"
  | "patientLanguage"
  | "clientStatus"
  | "patientZone"
  | "color" 
  | "action" ;

export type Column = {
  key: ColumnKey;
  label: string;
  filterable: boolean;
};

export type { Client } from "../../hooks/useClientList";
export type DataColumnKey = Exclude<ColumnKey, "action">;

/* ── Column definitions ─────────────────────────────────────────────────── */

export const COLUMNS: Column[] = [
  { key: "tempPatientId",             label: "Client Id",        filterable: false },
  { key: "lastName",       label: "Last Name",        filterable: true  },
  { key: "firstName",      label: "First Name",       filterable: true  },
  { key: "phone",          label: "Phone",            filterable: true  },
  { key: "fundingSourceName",  label: "Funding Source",   filterable: true  }, 
  { key: "supervisorName",     label: "Supervisor",       filterable: true  }, 
  { key: "caseManager",    label: "Case Manager",     filterable: true  },
  { key: "patientLanguage",       label: "Language",         filterable: true  },
  { key: "clientStatus",         label: "Status",           filterable: true  },
  { key: "patientZone",           label: "Zone",             filterable: true  },
  { key: "color",          label: "Color",            filterable: false },
  { key: "action",         label: "Action",           filterable: false },

];

/* ── Icons ─────────────────────────────────────────────────────────────── */

const FilterIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    width="12" height="12">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

/* ── Sub Components ────────────────────────────────────────────────────── */

const StatusBadge: React.FC<{ status?: Client["clientStatus"] }> = ({ status }) => {
  if (!status) return <span>—</span>;
  const cls =
    status === "Active"   ? "badge badge-active"   :
    status === "Inactive" ? "badge badge-inactive" :
                            "badge badge-pending";
  return <span className={cls}>{status}</span>;
};

const ActionButtons: React.FC<{ clientId: Client["tempPatientId"] }> = ({ clientId }) => (
  <div className="action-icons">
    <button
      className="action-btn-calender"
      onClick={() => console.log("Schedule for", clientId)}
    >
      📅
    </button>
    <button
      className="action-btn-ledger"
      onClick={() => console.log("View files for", clientId)}
    >
      📁
    </button>
  </div>
);

// ── Link button style ──────────────────────────────
const linkStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "#2563eb",
  cursor: "pointer",
  padding: 0,
  textDecoration: "underline",
  fontSize: "inherit",
  textAlign: "left",
};

const CellValue: React.FC<{
  col: Column;
  client: Client;
  onClientClick: (client: Client) => void;  // ← added
}> = ({ col, client, onClientClick }) => {
  switch (col.key) {
    case "clientStatus":
      return <StatusBadge status={client.clientStatus} />;

    case "action":
      return <ActionButtons clientId={client.tempPatientId} />;

    case "color":
      return client.color ? (
        <div
          className="color-dot"
          style={{ background: client.color, width: 20, height: 20, borderRadius: 4 }}
        />
      ) : <span>—</span>;

    case "tempPatientId":
      return <span className="id-link">{client.tempPatientId}</span>;

    // ── Link buttons ───────────────────────────────
    case "firstName":
      return (
        <button style={linkStyle} onClick={() => onClientClick(client)}>
          {client.firstName ?? "—"}
        </button>
      );

    case "lastName":
      return (
        <button style={linkStyle} onClick={() => onClientClick(client)}>
          {client.lastName ?? "—"}
        </button>
      );

    default: {
      const val = client[col.key as DataColumnKey];
      return <span>{val ?? "—"}</span>;
    }
  }
};

/* ── Loading / Error states ─────────────────────────────────────────────── */

export const TableSkeleton: React.FC = () => (
  <table className="data-table">
    <thead>
      <tr>{COLUMNS.map((col) => <th key={col.key}>{col.label}</th>)}</tr>
    </thead>
    <tbody>
      {[...Array(5)].map((_, i) => (
        <tr key={i}>
          {COLUMNS.map((col) => (
            <td key={col.key}>
              <div style={{
                height: 16, borderRadius: 4,
                background: "#e5e7eb",
                animation: "pulse 1.5s ease-in-out infinite",
                width: col.key === "action" ? 60 : "80%",
              }} />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export const TableError: React.FC<{ message: string }> = ({ message }) => (
  <table className="data-table">
    <thead>
      <tr>{COLUMNS.map((col) => <th key={col.key}>{col.label}</th>)}</tr>
    </thead>
    <tbody>
      <tr>
        <td colSpan={COLUMNS.length} style={{ textAlign: "center", color: "red", padding: 24 }}>
          Failed to load data: {message}
        </td>
      </tr>
    </tbody>
  </table>
);

/* ── Main Component ────────────────────────────────────────────────────── */

type ClientTableProps = {
  clients: Client[];
  columnFilters: Partial<Record<ColumnKey, ColumnFilter>>;
  onFilterIconClick: (column: ColumnKey, rect: DOMRect) => void;
  onClientClick: (client: Client) => void;  // ← added
  loading?: boolean;
  error?: string | null;
};

const ClientTable: React.FC<ClientTableProps> = ({
  clients,
  columnFilters,
  onFilterIconClick,
  onClientClick,   // ← added
  loading,
  error,
}) => {

  if (loading) return <TableSkeleton />;
  if (error)   return <TableError message={error} />;

  return (
    <table className="data-table">
      <thead>
        <tr>
          {COLUMNS.map((col) => (
            <th key={col.key}>
              {col.filterable ? (
                <div className="th-content">
                  <span>{col.label}</span>
                  <div
                    className={`filter-icon-wrapper flex-center${
                      columnFilters[col.key] ? " filter-active" : ""
                    }`}
                    onClick={(e: React.MouseEvent<HTMLDivElement>) => {
                      e.stopPropagation();
                      const rect = e.currentTarget.getBoundingClientRect();
                      onFilterIconClick(col.key, rect);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
                      if (e.key === "Enter") {
                        const rect = e.currentTarget.getBoundingClientRect();
                        onFilterIconClick(col.key, rect);
                      }
                    }}
                  >
                    <FilterIcon />
                  </div>
                </div>
              ) : (
                col.label
              )}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {clients.length === 0 ? (
          <tr>
            <td colSpan={COLUMNS.length} style={{ textAlign: "center", padding: 24 }}>
              No clients found
            </td>
          </tr>
        ) : (
          clients.map((client) => (
            <tr key={client.tempPatientId}>
              {COLUMNS.map((col) => (
                <td key={col.key}>
                  <CellValue
                    col={col}
                    client={client}
                    onClientClick={onClientClick}  // ← passed down
                  />
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default ClientTable;