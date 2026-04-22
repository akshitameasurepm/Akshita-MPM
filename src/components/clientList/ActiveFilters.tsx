import React from "react";
import { ColumnKey } from "./ClientTable";

type Filter = {
  column: ColumnKey;
  condition: "starts" | "contains";
  value: string;
};

type ActiveFiltersProps = {
  activeFilters: Filter[];
  onClear: (column: ColumnKey) => void;
};

/**
 * ActiveFilters
 * Renders dismissible chips for each active column filter.
 */
const ActiveFilters: React.FC<ActiveFiltersProps> = ({
  activeFilters,
  onClear,
}) => {
  if (!activeFilters.length) return null;

  return (
    <div id="activeFilters" className="active-filters">
      {activeFilters.map((f) => (
        <span key={f.column} className="filter-chip">
          <strong>{f.column}</strong>:{" "}
          {f.condition === "starts" ? "starts with" : "contains"} &quot;
          {f.value}&quot;
          <button
            className="chip-remove"
            onClick={() => onClear(f.column)}
            aria-label={`Remove filter on ${f.column}`}
          >
            ✕
          </button>
        </span>
      ))}
    </div>
  );
};

export default ActiveFilters;