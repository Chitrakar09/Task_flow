import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/cn";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (page: number) => void;
}

const PAGE_SIZE = 8;

/** Visual pagination only. Hook `onPageChange` up to your own slicing logic. */
export default function Pagination({ currentPage, totalPages, totalCount, onPageChange }: PaginationProps) {
  const start = (currentPage - 1) * PAGE_SIZE + 1;
  const end = Math.min(currentPage * PAGE_SIZE, totalCount);
  const pageNumbers = Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1);
  const buttonBase =
    "flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-medium transition-colors " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:text-muted/50";

  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-3">
      <p className="text-sm text-muted">
        Showing {start}–{end} of {totalCount}
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous page"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className={cn(buttonBase, "border border-line bg-white text-ink hover:bg-tint")}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <span className="px-2 text-sm text-muted sm:hidden">
          {currentPage} / {totalPages}
        </span>
        <div className="hidden items-center gap-1 sm:flex">
          {pageNumbers.map((number) => (
            <button
              key={number}
              type="button"
              aria-label={`Page ${number}`}
              aria-current={number === currentPage ? "page" : undefined}
              onClick={() => onPageChange(number)}
              className={cn(
                buttonBase,
                number === currentPage ? "bg-brand text-white" : "text-muted hover:bg-tint hover:text-brand",
              )}
            >
              {number}
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label="Next page"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className={cn(buttonBase, "border border-line bg-white text-ink hover:bg-tint")}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
