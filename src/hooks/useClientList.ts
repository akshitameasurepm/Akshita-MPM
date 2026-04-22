import { useState, useMemo, useCallback } from "react";
import { MOCK_CLIENTS } from "../data/ts/clients";
import { Client, ColumnKey } from "../components/clientList/ClientTable";
import { DataColumnKey } from "../components/clientList/ClientTable";
/* ── Types ─────────────────────────────────────────────────────────────── */

export type FilterCondition = "starts" | "contains";

export type ColumnFilter = {
  condition: FilterCondition;
  value: string;
};

export type ActiveFilter = {
  column: ColumnKey;
  condition: FilterCondition;
  value: string;
};

export type FilterPopup = {
  column: ColumnKey;
  anchorRect: DOMRect | null;
} | null;

/* ── Constants ─────────────────────────────────────────────────────────── */

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

/* ── Hook ──────────────────────────────────────────────────────────────── */

export function useClientList() {
  /* ── Search state ───────────────────────────────────────────────────── */
  const [clientIdSearch, setClientIdSearch] = useState<string>("");
  const [clientNameSearch, setClientNameSearch] = useState<string>("");
  const [clientTypeFilter, setClientTypeFilter] =
    useState<"inactive" | "non-billable">("non-billable");

  /* ── Column filter popup state ──────────────────────────────────────── */
  const [columnFilters, setColumnFilters] = useState<
    Partial<Record<ColumnKey, ColumnFilter>>
  >({});

  const [activeFilters, setActiveFilters] = useState<ActiveFilter[]>([]);
  const [filterPopup, setFilterPopup] = useState<FilterPopup>(null);

  const [filterCondition, setFilterCondition] =
    useState<FilterCondition>("contains");

  const [filterInput, setFilterInput] = useState<string>("");

  /* ── Pagination ─────────────────────────────────────────────────────── */
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);

  /* ── Modal ──────────────────────────────────────────────────────────── */
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  /* ── Derived: filtered data ─────────────────────────────────────────── */
  const filtered = useMemo<Client[]>(() => {
    let data = MOCK_CLIENTS as Client[];

    if (clientIdSearch.trim()) {
      data = data.filter((c) =>
        String(c.id).toLowerCase().includes(clientIdSearch.toLowerCase())
      );
    }

    if (clientNameSearch.trim()) {
      const q = clientNameSearch.toLowerCase();
      data = data.filter(
        (c) =>
          c.firstName?.toLowerCase().includes(q) ||
          c.lastName?.toLowerCase().includes(q)
      );
    }

    if (clientTypeFilter === "inactive") {
      data = data.filter((c) => c.status === "Inactive");
    }

Object.entries(columnFilters).forEach(([col, filter]) => {
  if (!filter?.value) return;
  if (col === "action") return; // ✅ critical fix

  const v = filter.value.toLowerCase();

  data = data.filter((c) => {
    const cellVal = String(c[col as DataColumnKey] ?? "").toLowerCase();

    return filter.condition === "starts"
      ? cellVal.startsWith(v)
      : cellVal.includes(v);
  });
});

    return data;
  }, [clientIdSearch, clientNameSearch, clientTypeFilter, columnFilters]);

  /* ── Pagination logic ───────────────────────────────────────────────── */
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

  /* ── Actions ───────────────────────────────────────────────────────── */

  const clearColumnFilter = useCallback((column: ColumnKey) => {
    setColumnFilters((prev) => {
      const next = { ...prev };
      delete next[column];
      return next;
    });

    setActiveFilters((prev) => prev.filter((f) => f.column !== column));
    setCurrentPage(1);
  }, []);

  const openFilterPopup = useCallback(
    (column: ColumnKey, anchorRect: DOMRect) => {
      const existing = columnFilters[column];

      setFilterCondition(existing?.condition ?? "contains");
      setFilterInput(existing?.value ?? "");
      setFilterPopup({ column, anchorRect });
    },
    [columnFilters]
  );

  const closeFilterPopup = useCallback(() => setFilterPopup(null), []);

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
          {
            column,
            condition: filterCondition,
            value: filterInput.trim(),
          },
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
      "First Name", "Last Name", "Case Manager", "Client Id", "Language",
      "Supervisor", "Action", "Allergy To Peanuts", "Color", "Funding Source",
      "Intake Filled Out", "Mom Phone", "Parent Present", "Phone", "Status", "Zone",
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
    clientIdSearch, setClientIdSearch,
    clientNameSearch, setClientNameSearch,
    clientTypeFilter, setClientTypeFilter,

    paginated, totalItems, totalPages,
    safeCurrentPage, setCurrentPage,
    pageSize, setPageSize, PAGE_SIZE_OPTIONS,
    rangeLabel,

    columnFilters, activeFilters,
    filterPopup, filterCondition, setFilterCondition,
    filterInput, setFilterInput,
    openFilterPopup, closeFilterPopup,
    applyColumnFilter, clearColumnFilter,

    showAddModal, setShowAddModal,

    exportToExcel,
  };
}