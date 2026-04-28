import { useState, useMemo, useCallback } from "react";
import { MOCK_CLIENTS } from "../data/ts/clients";

/* ── Types ─────────────────────────────────────────── */

export type ColumnKey =
  | "firstName" | "lastName" | "caseManager" | "id" | "language"
  | "supervisor" | "action" | "allergyToPeanuts" | "color"
  | "fundingSource" | "intakeFilledOut" | "momPhone"
  | "parentPresent" | "phone" | "status" | "zone";

export type DataColumnKey = Exclude<ColumnKey, "action">;

export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  caseManager: string;
  language: string;
  supervisor: string;
  allergyToPeanuts: string;
  color: string;
  fundingSource: string;
  intakeFilledOut: string;
  momPhone: string;
  parentPresent: string;
  phone: string;
  status: string;
  zone: string;
}

type FilterCondition = "starts" | "contains";

interface ColumnFilter {
  condition: FilterCondition;
  value: string;
}

type ColumnFilters = Partial<Record<DataColumnKey, ColumnFilter>>;

interface ActiveFilter {
  column: DataColumnKey;
  condition: FilterCondition;
  value: string;
}

interface FilterPopup {
  column: DataColumnKey;
  anchorRect: DOMRect;
}

/* ── Constants ─────────────────────────────────────── */

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

/* ── Hook ─────────────────────────────────────────── */

export function useClientList() {
  // ── Search ────────────────────────────────────────
  const [clientIdSearch, setClientIdSearch] = useState<string>("");
  const [clientNameSearch, setClientNameSearch] = useState<string>("");
  const [clientTypeFilter, setClientTypeFilter] = useState<"inactive" | "non-billable">("non-billable");

  // ── Column Filters ────────────────────────────────
  const [columnFilters, setColumnFilters] = useState<ColumnFilters>({});
  const [activeFilters, setActiveFilters] = useState<ActiveFilter[]>([]);
  const [filterPopup, setFilterPopup] = useState<FilterPopup | null>(null);
  const [filterCondition, setFilterCondition] = useState<FilterCondition>("contains");
  const [filterInput, setFilterInput] = useState<string>("");

  // ── Pagination ────────────────────────────────────
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);

  // ── Modal ─────────────────────────────────────────
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // ── Filtered Data ─────────────────────────────────
  const filtered = useMemo<Client[]>(() => {
    let data: Client[] = MOCK_CLIENTS;

    if (clientIdSearch.trim()) {
      data = data.filter((c) =>
        c.id.toLowerCase().includes(clientIdSearch.toLowerCase())
      );
    }

    if (clientNameSearch.trim()) {
      const q = clientNameSearch.toLowerCase();
      data = data.filter(
        (c) =>
          c.firstName.toLowerCase().includes(q) ||
          c.lastName.toLowerCase().includes(q)
      );
    }

    if (clientTypeFilter === "inactive") {
      data = data.filter((c) => c.status === "Inactive");
    }

    // ✅ FIXED TYPE ISSUE HERE
    Object.entries(columnFilters).forEach(([col, filter]) => {
      if (!filter?.value) return;

      const v = filter.value.toLowerCase();
      const key = col as DataColumnKey;

      data = data.filter((c) => {
        const cellVal = String(c[key] ?? "").toLowerCase();
        return filter.condition === "starts"
          ? cellVal.startsWith(v)
          : cellVal.includes(v);
      });
    });

    return data;
  }, [clientIdSearch, clientNameSearch, clientTypeFilter, columnFilters]);

  // ── Pagination Derived ────────────────────────────
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginated = useMemo<Client[]>(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safeCurrentPage, pageSize]);

  const rangeLabel = useMemo<string>(() => {
    if (totalItems === 0) return "0 items";
    const start = (safeCurrentPage - 1) * pageSize + 1;
    const end = Math.min(safeCurrentPage * pageSize, totalItems);
    return `${start} - ${end} of ${totalItems} items`;
  }, [safeCurrentPage, pageSize, totalItems]);

  // ── Actions ───────────────────────────────────────

  const openFilterPopup = useCallback(
    (column: DataColumnKey, anchorRect: DOMRect) => {
      const existing = columnFilters[column];
      setFilterCondition(existing?.condition ?? "contains");
      setFilterInput(existing?.value ?? "");
      setFilterPopup({ column, anchorRect });
    },
    [columnFilters]
  );

  const closeFilterPopup = useCallback(() => setFilterPopup(null), []);

  const clearColumnFilter = useCallback((column: DataColumnKey) => {
    setColumnFilters((prev) => {
      const next = { ...prev };
      delete next[column];
      return next;
    });
    setActiveFilters((prev) => prev.filter((f) => f.column !== column));
    setCurrentPage(1);
  }, []);

  const applyColumnFilter = useCallback(() => {
    if (!filterPopup) return;
    const { column } = filterPopup;

    if (filterInput.trim()) {
      setColumnFilters((prev) => ({
        ...prev,
        [column]: {
          condition: filterCondition,
          value: filterInput.trim(),
        },
      }));

      setActiveFilters((prev) => {
        const without = prev.filter((f) => f.column !== column);
        return [
          ...without,
          { column, condition: filterCondition, value: filterInput.trim() },
        ];
      });
    } else {
      clearColumnFilter(column);
    }

    setCurrentPage(1);
    setFilterPopup(null);
  }, [filterPopup, filterInput, filterCondition, clearColumnFilter]);

  const exportToExcel = useCallback(() => {
    const headers = [
      "First Name","Last Name","Case Manager","Client Id","Language",
      "Supervisor","Action","Allergy To Peanuts","Color","Funding Source",
      "Intake Filled Out","Mom Phone","Parent Present","Phone","Status","Zone",
    ];

    const rows = filtered.map((c) => [
      c.firstName, c.lastName, c.caseManager, c.id, c.language,
      c.supervisor, "", c.allergyToPeanuts, c.color, c.fundingSource,
      c.intakeFilledOut, c.momPhone, c.parentPresent, c.phone, c.status, c.zone,
    ]);

    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "clients.csv";
    a.click();

    URL.revokeObjectURL(url);
  }, [filtered]);

  return {
    // search
    clientIdSearch, setClientIdSearch,
    clientNameSearch, setClientNameSearch,
    clientTypeFilter, setClientTypeFilter,

    // data
    paginated, totalItems, totalPages,
    safeCurrentPage, setCurrentPage,
    pageSize, setPageSize, PAGE_SIZE_OPTIONS,
    rangeLabel,

    // column filter
    columnFilters, activeFilters,
    filterPopup, filterCondition, setFilterCondition,
    filterInput, setFilterInput,
    openFilterPopup, closeFilterPopup,
    applyColumnFilter, clearColumnFilter,

    // modal
    showAddModal, setShowAddModal,

    // actions
    exportToExcel,
  };
}