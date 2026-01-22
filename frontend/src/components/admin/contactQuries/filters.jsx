import React from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/shared/Input";
import { customFetch } from "@/utils/customFetch";

import {
  Filter,
  X,
  Calendar,
  Clock,
  ArrowUpAZ,
  ArrowDownAZ,
  RotateCcw,
  Download,
} from "lucide-react";

export function Filters ({
  filters,
  clearFilters,
  handleFilterChange,
  showFilters,
  setShowFilters,
  hasActiveFilters,
}) {
  const getSortIcon = (sortType) => {
    switch (sortType) {
      case "newest":
        return <Clock size={16} className="text-blue-600" />;
      case "oldest":
        return <Clock size={16} className="text-gray-600" />;
      case "name":
        return <ArrowUpAZ size={16} className="text-green-600" />;
      case "name-desc":
        return <ArrowDownAZ size={16} className="text-green-600" />;
      default:
        return <Clock size={16} className="text-blue-600" />;
    }
  };

  const getSortLabel = (sortType) => {
    switch (sortType) {
      case "newest":
        return "Newest First";
      case "oldest":
        return "Oldest First";
      case "name":
        return "Name A-Z";
      case "name-desc":
        return "Name Z-A";
      default:
        return "Newest First";
    }
  };

  const handleExportExcelFile = async () => {
    try {
      const queryParams = new URLSearchParams({
        format: "xlsx",
        sortBy: filters.sortBy,
      });

      // Add date filters to export
      if (filters.startDate) {
        queryParams.append("startDate", filters.startDate);
      }
      if (filters.endDate) {
        queryParams.append("endDate", filters.endDate);
      }

      // CRITICAL FIX: Use responseType: 'blob' for binary data
      const response = await customFetch.get(
        `/contact/export?${queryParams.toString()}`,
        {
          responseType: "blob", // This is crucial for Excel files
        }
      );

      // Create blob with correct MIME type
      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `contacts-${new Date().toISOString().split("T")[0]}.xlsx`;
      document.body.appendChild(link); // Add to DOM for compatibility
      link.click();
      document.body.removeChild(link); // Clean up
      URL.revokeObjectURL(url);

      toast.success("Contacts exported successfully!");
    } catch (error) {
      console.error("Export contacts error:", error);
      toast.error("Failed to export contacts");
    }
  };
  return (
    <div>
      <button
        onClick={() => setShowFilters((prev) => !prev)}
        className={` px-6 py-2.5 bg-primary/90 hover:bg-primary  text-white rounded-lg transition-colors shadow-sm font-medium flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed ${
          showFilters || hasActiveFilters
            ? "bg-[var(--b  lue-500)] hover:bg-[var(--blue-600)] text-[var(--foreground)]"
            : "cursor-pointer px-6 py-2.5 bg-[var(--gold-500)] text-white rounded-lg hover:bg-[var(--gold-600)] transition-colors shadow-sm font-medium flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        }`}
      >
        <Filter size={18} />
        Filters
        {hasActiveFilters && (
          <span className="bg-[var(--black)] text-[var(--white)] text-xs px-2 py-0.5 rounded-full font-medium">
            {
              [
                filters.startDate,
                filters.endDate,
                filters.sortBy !== "newest",
              ].filter(Boolean).length
            }
          </span>
        )}
      </button>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-4 absolute top-full left-0 z-50 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Filter size={20} />
              Filter & Sort Options
            </h3>
            <button
              onClick={() => setShowFilters((prev) => !prev)}
              className="text-gray-500 hover:text-gray-700 p-1"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Date Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Calendar size={16} />
                Start Date
              </label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) =>
                  handleFilterChange("startDate", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--gold-500)] focus:border-[var(--gold-500)]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Calendar size={16} />
                End Date
              </label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => handleFilterChange("endDate", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--gold-500)] focus:border-[var(--gold-500)]"
              />
            </div>

            {/* Sort Options */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                {getSortIcon(filters.sortBy)}
                Sort By
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange("sortBy", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--gold-500)] focus:border-[var(--gold-500)]"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Name A-Z</option>
                <option value="name-desc">Name Z-A</option>
              </select>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center gap-3 pt-2 border-t border-gray-200">
            {hasActiveFilters && (
              <Button
                onClick={() => {
                  clearFilters();
                  setShowFilters((prev) => !prev);
                }}
                className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-3 py-1.5 rounded-md text-sm"
              >
                <RotateCcw size={14} />
                Clear Filters
              </Button>
            )}
            <div className="text-sm text-gray-600">
              Current sort:{" "}
              <span className="font-medium">
                {getSortLabel(filters.sortBy)}
              </span>
            </div>
            <button
              onClick={handleExportExcelFile}
              className="flex justify-end items-center gap-2 text-blue-600 px-4 py-2 rounded-lg transition-colors"
            >
              <Download size={18} />
              Download as Excel file
            </button>
          </div>
        </div>
      )}

      {/* Active Filters Summary */}
      {hasActiveFilters && !showFilters && (
        <div className="bg-[var(--white)] border border-[var(--gold-200)] rounded-lg p-2.5 absolute top-0 left-40 z-50 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm text-[var(--black)]">
              <Filter size={16} />
              <span className="font-medium">Active Filters:</span>
              {filters.startDate && (
                <span className="bg-[var(--gold-500)] px-2 py-1 rounded text-xs">
                  From: {new Date(filters.startDate).toLocaleDateString()}
                </span>
              )}
              {filters.endDate && (
                <span className="bg-[var(--gold-500)] px-2 py-1 rounded text-xs">
                  To: {new Date(filters.endDate).toLocaleDateString()}
                </span>
              )}
              {filters.sortBy !== "newest" && (
                <span className="bg-[var(--gold-100)] px-2 py-1 rounded text-xs flex items-center gap-1">
                  {getSortIcon(filters.sortBy)}
                  {getSortLabel(filters.sortBy)}
                </span>
              )}
              <button
                onClick={clearFilters}
                className="text-blue-600 hover:text-blue-800 text-sm underline"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

