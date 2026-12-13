"use client";
import { Button } from "./button";
import type { ComponentPropsWithRef } from "react";
import { PaginationRoot } from "./pagination-parts";
type ManagedPaginationProps = { page: number; pageCount: number; onPageChange: (page: number) => void; label?: string };
export function Pagination(props: ManagedPaginationProps | ComponentPropsWithRef<typeof PaginationRoot>) {
  return "page" in props ? <ManagedPagination {...props} /> : <PaginationRoot {...props} />;
}
function ManagedPagination({ page, pageCount, onPageChange, label = "Pagination" }: ManagedPaginationProps) {
  const count = Math.max(1, Math.floor(pageCount) || 1);
  const current = Math.min(count, Math.max(1, Math.floor(page) || 1));
  return <nav aria-label={label} className="flex flex-wrap items-center justify-between gap-control">
    <Button variant="outline" disabled={current <= 1} onClick={() => onPageChange(current - 1)}>Previous</Button>
    <span className="text-label text-muted-foreground" aria-live="polite">Page {current} of {count}</span>
    <Button variant="outline" disabled={current >= count} onClick={() => onPageChange(current + 1)}>Next</Button>
  </nav>;
}

export { PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, PaginationRoot } from "./pagination-parts";
