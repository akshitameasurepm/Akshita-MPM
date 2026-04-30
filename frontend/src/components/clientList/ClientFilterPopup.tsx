import React, { useEffect, useRef } from "react";
import { FilterPopup, FilterCondition } from "../../hooks/useClientList";
import { ColumnKey } from "./ClientTable";

/* ── Types ─────────────────────────────────────────────────────────────── */

type ColumnFilterPopupProps = {
  filterPopup: FilterPopup | null;
  filterCondition: FilterCondition;
  setFilterCondition: (value: FilterCondition) => void;
  filterInput: string;
  setFilterInput: (value: string) => void;
  onApply: () => void;
  onClear: (column: ColumnKey) => void;
  onClose: () => void;
};

/**
 * ColumnFilterPopup
 * Floating popup for per-column filtering (contains / starts with).
 */
const ColumnFilterPopup: React.FC<ColumnFilterPopupProps> = ({
  filterPopup,
  filterCondition,
  setFilterCondition,
  filterInput,
  setFilterInput,
  onApply,
  onClear,
  onClose,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  // Close on outside click.
  // The setTimeout delay is critical: without it, the same click event that
  // opens the popup bubbles up to document and immediately closes it again.
  useEffect(() => {
    if (!filterPopup) return;

    const handler = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) {
        onClose();
      }
    };

    const timeout = setTimeout(() => {
      document.addEventListener("click", handler);
    }, 0);

    return () => {
      clearTimeout(timeout);
      document.removeEventListener("click", handler);
    };
  }, [filterPopup, onClose]);

  if (!filterPopup) return null;

  const { anchorRect } = filterPopup;

  const style: React.CSSProperties = {
    position: "fixed",
    top: anchorRect ? anchorRect.bottom + 4 : 100,
    left: anchorRect ? anchorRect.left : 200,
    zIndex: 9999,
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") onApply();
    if (e.key === "Escape") onClose();
  };

  return (
    <div
      id="columnFilterPopup"
      className="column-filter-popup"
      style={style}
      ref={ref}
    >
      <div className="filter-header">Show items with value that:</div>

      <div className="filter-body">
        <div className="custom-select-box">
          <select
            id="filterCondition"
            value={filterCondition}
            onChange={(e) =>
              setFilterCondition(e.target.value as FilterCondition)
            }
          >
            <option value="starts">Starts with</option>
            <option value="contains">Contains</option>
          </select>
        </div>

        <input
          type="text"
          id="filterInput"
          className="filter-input"
          placeholder="Type to filter..."
          value={filterInput}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setFilterInput(e.target.value)
          }
          onKeyDown={handleKeyDown}
          autoFocus
        />

        <div className="column-filter-actions">
          <button
            id="applyFilterBtn"
            className="btn btn-primary"
            onClick={onApply}
          >
            Filter
          </button>

          <button
            id="clearFilterBtn"
            className="btn btn-outline"
            onClick={() => {
              onClear(filterPopup.column);
              onClose();
            }}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};

export default ColumnFilterPopup;