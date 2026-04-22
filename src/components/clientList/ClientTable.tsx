import React from "react";
import { ColumnFilter } from "../../hooks/useClientList";

/* ── Types ─────────────────────────────────────────────────────────────── */

export type ColumnKey =
  | "firstName"
  | "lastName"
  | "caseManager"
  | "id"
  | "language"
  | "supervisor"
  | "action"
  | "allergyToPeanuts"
  | "color"
  | "fundingSource"
  | "intakeFilledOut"
  | "momPhone"
  | "parentPresent"
  | "phone"
  | "status"
  | "zone";

export type Column = {
  key: ColumnKey;
  label: string;
  filterable: boolean;
};

export type Client = {
  id: string | number;
  firstName?: string;
  lastName?: string;
  caseManager?: string;
  language?: string;
  supervisor?: string;
  allergyToPeanuts?: string;
  color?: string;
  fundingSource?: string;
  intakeFilledOut?: string;
  momPhone?: string;
  parentPresent?: string;
  phone?: string;
  status?: "Active" | "Inactive" | "Pending";
  zone?: string;
};

/* ── Column definitions ─────────────────────────────────────────────────── */

export const COLUMNS: Column[] = [
  { key: "firstName", label: "First Name", filterable: true },
  { key: "lastName", label: "Last Name", filterable: true },
  { key: "caseManager", label: "Case Manager", filterable: true },
  { key: "id", label: "Client Id", filterable: false },
  { key: "language", label: "Language", filterable: true },
  { key: "supervisor", label: "Supervisor", filterable: true },
  { key: "action", label: "Action", filterable: false },
  { key: "allergyToPeanuts", label: "Allergy To Peanuts", filterable: true },
  { key: "color", label: "Color", filterable: false },
  { key: "fundingSource", label: "Funding Source", filterable: true },
  { key: "intakeFilledOut", label: "Intake Filled Out", filterable: true },
  { key: "momPhone", label: "Mom Phone", filterable: true },
  { key: "parentPresent", label: "Parent Present", filterable: true },
  { key: "phone", label: "Phone", filterable: true },
  { key: "status", label: "Status", filterable: true },
  { key: "zone", label: "Zone", filterable: true },
];
export type DataColumnKey = Exclude<ColumnKey, "action">;
/* ── Icons ─────────────────────────────────────────────────────────────── */

const FilterIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    width="12" height="12">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

/* ── Sub Components ────────────────────────────────────────────────────── */

const StatusBadge: React.FC<{ status?: Client["status"] }> = ({ status }) => {
  const cls =
    status === "Active"
      ? "badge badge-active"
      : status === "Inactive"
      ? "badge badge-inactive"
      : "badge badge-pending";

  return <span className={cls}>{status}</span>;
};

const ActionButtons: React.FC<{ clientId: Client["id"] }> = ({ clientId }) => {
  return (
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
};

const CellValue: React.FC<{ col: Column; client: Client }> = ({ col, client }) => {
  switch (col.key) {
    case "status":
      return <StatusBadge status={client.status} />;

    case "action":
      return <ActionButtons clientId={client.id} />;

    case "color":
      return (
        <div
          className="color-dot"
          style={{
            background: client.color,
            width: 20,
            height: 20,
            borderRadius: 4,
          }}
        />
      );

    case "id":
      return <span className="id-link">{client.id}</span>;

    default:
      return <span>{client[col.key] ?? "—"}</span>;
  }
};

/* ── Main Component ────────────────────────────────────────────────────── */

type ClientTableProps = {
  clients: Client[];
  columnFilters: Partial<Record<ColumnKey, ColumnFilter>>;
  onFilterIconClick: (column: ColumnKey, rect: DOMRect) => void;
};

const ClientTable: React.FC<ClientTableProps> = ({
  clients,
  columnFilters,
  onFilterIconClick,
}) => {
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
            <td colSpan={COLUMNS.length} style={{ textAlign: "center" }}>
              No clients found
            </td>
          </tr>
        ) : (
          clients.map((client) => (
            <tr key={client.id}>
              {COLUMNS.map((col) => (
                <td key={col.key}>
                  <CellValue col={col} client={client} />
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
