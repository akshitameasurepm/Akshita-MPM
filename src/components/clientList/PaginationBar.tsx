import React, { useMemo } from "react";

const MAX_VISIBLE_PAGES = 5;

type PaginationBarProps = {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  rangeLabel: string;
  pageSizeOptions: number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

/**
 * PaginationBar
 * First / Prev / numbered pages / Next / Last + items-per-page selector.
 */
const PaginationBar: React.FC<PaginationBarProps> = ({
  currentPage,
  totalPages,
  pageSize,
  rangeLabel,
  pageSizeOptions,
  onPageChange,
  onPageSizeChange,
}) => {
  const pages = useMemo<number[]>(() => {
    const half = Math.floor(MAX_VISIBLE_PAGES / 2);

    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, start + MAX_VISIBLE_PAGES - 1);

    if (end - start < MAX_VISIBLE_PAGES - 1) {
      start = Math.max(1, end - MAX_VISIBLE_PAGES + 1);
    }

    const arr: number[] = [];
    for (let i = start; i <= end; i++) arr.push(i);

    return arr;
  }, [currentPage, totalPages]);

  return (
    <div className="pagination-bar" id="clientPagination">
      <div className="pagination-left">
        <button
          className="page-btn first"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          aria-label="First page"
        >
          «
        </button>

        <button
          className="page-btn prev"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          ‹
        </button>

        <div className="page-numbers">
          {pages.map((p) => (
            <button
              key={p}
              className={`page-btn${p === currentPage ? " active" : ""}`}
              onClick={() => onPageChange(p)}
              aria-label={`Page ${p}`}
              aria-current={p === currentPage ? "page" : undefined}
            >
              {p}
            </button>
          ))}
        </div>

        <button
          className="page-btn next"
          onClick={() =>
            onPageChange(Math.min(totalPages, currentPage + 1))
          }
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          ›
        </button>

        <button
          className="page-btn last"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          aria-label="Last page"
        >
          »
        </button>
      </div>

      <div className="pagination-right">
        <span className="pagination-label">Items per page</span>

        <div className="custom-select-box pagination-page-size">
          <select
            className="page-size-select"
            value={pageSize}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              onPageSizeChange(Number(e.target.value))
            }
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <span className="item-range">{rangeLabel}</span>
      </div>
    </div>
  );
};

export default PaginationBar;