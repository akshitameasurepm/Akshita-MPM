import { useState, useEffect, useMemo, useCallback } from "react";
import { clientService } from "../services/clientService";

/* ── Types ─────────────────────────────────────────── */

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
  | "action";

export type DataColumnKey = Exclude<ColumnKey, "action">;

export interface Client {
  tempPatientId: string;
  firstName: string;
  lastName: string;
  caseManager: string;
  patientLanguage: string;
  supervisorName: string;
  color: string;
  fundingSourceName: string;
  intakeFilledOut: string;
  momPhone: string;
  parentPresent: string;
  phone: string;
  clientStatus: string;
  patientZone: string;
  totalCount: number;
}

export type FilterCondition = "starts" | "contains";

export interface ColumnFilter {
  condition: FilterCondition;
  value: string;
}

export type ColumnFilters = Partial<Record<DataColumnKey, ColumnFilter>>;

export interface ActiveFilter {
  column: ColumnKey;
  condition: FilterCondition;
  value: string;
}

export interface FilterPopup {
  column: ColumnKey;
  anchorRect: DOMRect;
}

/* ── Constants ─────────────────────────────────────── */

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];


const toServerPage = (page: number) => page; // 

/* ── Hook ─────────────────────────────────────────── */

export function useClientList() {

  // ── API State ──────────────────────────────────────
  const [allClients, setAllClients]     = useState<Client[]>([]);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [loading, setLoading]           = useState<boolean>(true);
  const [error, setError]               = useState<string | null>(null);

  // ── Search (filters current page only) ────────────
  const [clientIdSearch, setClientIdSearch]     = useState<string>("");
  const [clientNameSearch, setClientNameSearch] = useState<string>("");
  const [clientTypeFilter, setClientTypeFilter] = useState<"inactive" | "non-billable">("non-billable");

  // ── Column Filters ─────────────────────────────────
  const [columnFilters, setColumnFilters]     = useState<ColumnFilters>({});
  const [activeFilters, setActiveFilters]     = useState<ActiveFilter[]>([]);
  const [filterPopup, setFilterPopup]         = useState<FilterPopup | null>(null);
  const [filterCondition, setFilterCondition] = useState<FilterCondition>("contains");
  const [filterInput, setFilterInput]         = useState<string>("");

  // ── Pagination (always 1-based in UI) ─────────────
  const [pageNumber, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize]       = useState<number>(20);

  // ── Modal ──────────────────────────────────────────
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  /* ── Fetch ────────────────────────────────────────
     UI page 4 → toServerPage(4) → server gets 4 (1-based)
                               OR → server gets 3 (0-based)
     Change toServerPage() above to match your .NET controller.
  ─────────────────────────────────────────────────── */
  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    clientService.getAll(
      2,     // siteId
      702,   // employeeId
      false, // isInternalClient
      4,     // statusId
      "219,990,990,219,1367,1329,1062,42,596,1282,1137,219,990,1375,813,1122,30,626,38,1039,1368,48,1297,1227,1063,41,269,1367,1195,1136,801,1346,183,1131,1129,1064,29,182,1207,993,1206,1132,1127,47,1150,1208,1055,8,751,1322,1128,9",
      true,                    // teamOnly
      pageNumber, // UI page 4 → sends 4 (or 3 if 0-based)
      pageSize,
      controller.signal
    )
      .then((data: Client[]) => {
        setAllClients(data);
        setTotalRecords(data[0]?.totalCount ?? 0);
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [pageNumber, pageSize]);

  /* ── Client-side filter (current page only) ──────── */
  const filtered = useMemo<Client[]>(() => {
    let data = allClients;

    if (clientIdSearch.trim()) {
      const q = clientIdSearch.toLowerCase();
      data = data.filter((c) => c.tempPatientId.toLowerCase().includes(q));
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
      data = data.filter((c) => c.clientStatus === "Inactive");
    }

    Object.entries(columnFilters).forEach(([col, filter]) => {
      if (!filter?.value) return;
      const v   = filter.value.toLowerCase();
      const key = col as DataColumnKey;
      data = data.filter((c) => {
        const cellVal = String(c[key] ?? "").toLowerCase();
        return filter.condition === "starts"
          ? cellVal.startsWith(v)
          : cellVal.includes(v);
      });
    });

    return data;
  }, [allClients, clientIdSearch, clientNameSearch, clientTypeFilter, columnFilters]);

  /* ── Pagination Derived ───────────────────────────── */
  const totalItems      = totalRecords;
  const totalPages      = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(pageNumber, totalPages);

  // No client-side slice — server already returned the correct page
  const paginated = filtered;

  const rangeLabel = useMemo<string>(() => {
    if (totalItems === 0) return "0 items";
    const start = (safeCurrentPage - 1) * pageSize + 1;
    const end   = Math.min(safeCurrentPage * pageSize, totalItems);
    return `${start} – ${end} of ${totalItems} items`;
  }, [safeCurrentPage, pageSize, totalItems]);

  /* ── Page size change — resets to page 1 ─────────── */
  const handlePageSizeChange = useCallback((size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  }, []);

  /* ── Filter Actions ──────────────────────────────── */
  const openFilterPopup = useCallback(
    (column: ColumnKey, anchorRect: DOMRect) => {
      const existing = columnFilters[column as DataColumnKey];
      setFilterCondition(existing?.condition ?? "contains");
      setFilterInput(existing?.value ?? "");
      setFilterPopup({ column, anchorRect });
    },
    [columnFilters]
  );

  const closeFilterPopup = useCallback(() => setFilterPopup(null), []);

  const clearColumnFilter = useCallback((column: ColumnKey) => {
    setColumnFilters((prev) => {
      const next = { ...prev };
      delete next[column as DataColumnKey];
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
        [column]: { condition: filterCondition, value: filterInput.trim() },
      }));
      setActiveFilters((prev) => [
        ...prev.filter((f) => f.column !== column),
        { column, condition: filterCondition, value: filterInput.trim() },
      ]);
    } else {
      clearColumnFilter(column);
    }

    setCurrentPage(1);
    setFilterPopup(null);
  }, [filterPopup, filterInput, filterCondition, clearColumnFilter]);

  /* ── Export ──────────────────────────────────────── */
  const exportToExcel = useCallback(() => {
    const EXPORT_KEYS: DataColumnKey[] = [
      "tempPatientId", "lastName", "firstName", "phone",
      "fundingSourceName", "supervisorName", "caseManager",
      "patientLanguage", "clientStatus", "patientZone", "color",
    ];
    const rows = filtered.map((c) => EXPORT_KEYS.map((k) => c[k] ?? ""));
    const csv  = [EXPORT_KEYS, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url;
    a.download = "clients.csv";
    a.click();
    URL.revokeObjectURL(url);
  }, [filtered]);

  /* ── Return ──────────────────────────────────────── */
  return {
    loading, error,

    // search
    clientIdSearch, setClientIdSearch,
    clientNameSearch, setClientNameSearch,
    clientTypeFilter, setClientTypeFilter,

    // data
    paginated,
    totalItems,
    totalPages,
    safeCurrentPage, setCurrentPage,
    pageSize, PAGE_SIZE_OPTIONS,
    setPageSize: handlePageSizeChange,
    rangeLabel,

    // column filter
    columnFilters, activeFilters,
    filterPopup, filterCondition, setFilterCondition,
    filterInput, setFilterInput,
    openFilterPopup, closeFilterPopup,
    applyColumnFilter, clearColumnFilter,

    // modal
    showAddModal, setShowAddModal,

    // export
    exportToExcel,
  };
}