import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AlertCircle, Clock, FileSpreadsheet, Search } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import type { VisaApplication } from "../backend.d";
import { useHistoricalData } from "../hooks/useQueries";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const VISA_BADGE_COLORS: Record<string, string> = {
  Tourist: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Student: "bg-blue-50 text-blue-700 border-blue-200",
  Work: "bg-violet-50 text-violet-700 border-violet-200",
  Family: "bg-orange-50 text-orange-700 border-orange-200",
  Business: "bg-sky-50 text-sky-700 border-sky-200",
  Transit: "bg-gray-50 text-gray-600 border-gray-200",
};

const PAGE_SIZE = 10;

function TableSkeleton() {
  return (
    <div data-ocid="history.loading_state" className="space-y-3">
      <Skeleton className="h-10 w-full rounded-lg" />
      {Array.from({ length: 8 }, (_, i) => `skel-row-${i}`).map((key) => (
        <Skeleton key={key} className="h-12 w-full rounded-md" />
      ))}
    </div>
  );
}

export default function HistoricalDataTab() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError, error } = useHistoricalData();

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = search.trim().toLowerCase();
    if (!q) return data;
    return data.filter(
      (app: VisaApplication) =>
        app.country.toLowerCase().includes(q) ||
        app.visaType.toLowerCase().includes(q) ||
        app.office.toLowerCase().includes(q),
    );
  }, [data, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const handleSearch = (val: string) => {
    setSearch(val);
    setCurrentPage(1);
  };

  const handlePrev = () => setCurrentPage((p) => Math.max(1, p - 1));
  const handleNext = () => setCurrentPage((p) => Math.min(totalPages, p + 1));

  // Generate page numbers to show
  const pageNumbers = useMemo(() => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push("...");
      for (
        let i = Math.max(2, safePage - 1);
        i <= Math.min(totalPages - 1, safePage + 1);
        i++
      ) {
        pages.push(i);
      }
      if (safePage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  }, [totalPages, safePage]);

  return (
    <div className="space-y-5">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">
            Historical Applications
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {isLoading
              ? "Loading records..."
              : `${filtered.length.toLocaleString()} records${search ? " matching your search" : " in the dataset"}`}
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            data-ocid="history.search_input"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search by country, visa type, office..."
            className="pl-9 bg-card border-border h-10 text-sm"
          />
        </div>
      </div>

      <Card className="border border-border card-elevated overflow-hidden">
        {isLoading && (
          <CardContent className="pt-6">
            <TableSkeleton />
          </CardContent>
        )}

        {isError && !isLoading && (
          <CardContent className="pt-6">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Failed to Load Data</AlertTitle>
              <AlertDescription>
                {error?.message || "Unable to fetch historical records."}
              </AlertDescription>
            </Alert>
          </CardContent>
        )}

        {!isLoading && !isError && filtered.length === 0 && (
          <CardContent className="pt-6">
            <div
              data-ocid="history.empty_state"
              className="flex flex-col items-center justify-center py-16 gap-3 text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center">
                <FileSpreadsheet className="w-7 h-7 text-muted-foreground" />
              </div>
              <p className="font-semibold text-foreground">No Records Found</p>
              <p className="text-sm text-muted-foreground max-w-xs">
                {search
                  ? `No applications match "${search}". Try a different search term.`
                  : "No historical data is available yet."}
              </p>
              {search && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSearch("")}
                >
                  Clear Search
                </Button>
              )}
            </div>
          </CardContent>
        )}

        {!isLoading && !isError && filtered.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <Table data-ocid="history.table">
                <TableHeader>
                  <TableRow className="bg-secondary/50 hover:bg-secondary/50">
                    <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider w-16">
                      ID
                    </TableHead>
                    <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider">
                      Visa Type
                    </TableHead>
                    <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider">
                      Country
                    </TableHead>
                    <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider">
                      Processing Office
                    </TableHead>
                    <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider">
                      Submission Month
                    </TableHead>
                    <TableHead className="font-semibold text-foreground text-xs uppercase tracking-wider text-right">
                      Processing Days
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pageItems.map((app: VisaApplication, idx) => {
                    const rowNum = (safePage - 1) * PAGE_SIZE + idx + 1;
                    const badgeClass =
                      VISA_BADGE_COLORS[app.visaType] ??
                      "bg-gray-50 text-gray-600 border-gray-200";
                    const monthName =
                      MONTH_NAMES[Number(app.submissionMonth) - 1] ??
                      `Month ${app.submissionMonth}`;
                    return (
                      <motion.tr
                        key={String(app.id)}
                        data-ocid={`history.row.${rowNum}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.02 }}
                        className="border-b border-border hover:bg-secondary/30 transition-colors"
                      >
                        <TableCell className="text-xs text-muted-foreground font-mono">
                          #{String(app.id).padStart(4, "0")}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border ${badgeClass}`}
                          >
                            {app.visaType}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm font-medium text-foreground">
                          {app.country}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {app.office}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {monthName}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <Clock className="w-3 h-3 text-muted-foreground" />
                            <span className="text-sm font-semibold text-foreground">
                              {Number(app.processingDays)}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              days
                            </span>
                          </div>
                        </TableCell>
                      </motion.tr>
                    );
                  })}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="border-t border-border px-4 py-3 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  Page{" "}
                  <span className="font-medium text-foreground">
                    {safePage}
                  </span>{" "}
                  of{" "}
                  <span className="font-medium text-foreground">
                    {totalPages}
                  </span>{" "}
                  ·{" "}
                  <span className="font-medium text-foreground">
                    {filtered.length}
                  </span>{" "}
                  total records
                </p>
                <Pagination className="w-auto mx-0">
                  <PaginationContent className="gap-1">
                    <PaginationItem>
                      <PaginationPrevious
                        data-ocid="history.pagination_prev"
                        onClick={handlePrev}
                        className={`cursor-pointer h-8 px-3 text-xs ${safePage === 1 ? "pointer-events-none opacity-40" : ""}`}
                      />
                    </PaginationItem>
                    {pageNumbers.map((page, i) => (
                      <PaginationItem
                        key={page === "..." ? `ellipsis-${i}` : `page-${page}`}
                      >
                        {page === "..." ? (
                          <PaginationEllipsis className="h-8 w-8" />
                        ) : (
                          <PaginationLink
                            onClick={() => setCurrentPage(page as number)}
                            isActive={safePage === page}
                            className="cursor-pointer h-8 w-8 text-xs"
                          >
                            {page}
                          </PaginationLink>
                        )}
                      </PaginationItem>
                    ))}
                    <PaginationItem>
                      <PaginationNext
                        data-ocid="history.pagination_next"
                        onClick={handleNext}
                        className={`cursor-pointer h-8 px-3 text-xs ${safePage === totalPages ? "pointer-events-none opacity-40" : ""}`}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  );
}
