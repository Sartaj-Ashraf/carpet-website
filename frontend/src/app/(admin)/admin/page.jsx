// import React from 'react'

// const page = () => {
//   return (
//     <div>
//     Hi there
//     </div>
//   )
// }

// export default page

"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { customFetch } from "@/utils/customFetch";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { Filters } from "@/components/admin/contactQuries/filters";
import { ReadFullContactQueryModal } from "@/components/admin/contactQuries/ReadFullContactQueryModal";
import { Eye, Trash2, ChevronLeft, ChevronRight } from "lucide-react";

function ContactQueriesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [contactQueries, setContactQueries] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalQueries: 0,
    limit: 6,
  });

  // Filter states
  const [filters, setFilters] = useState({
    search: "",
    startDate: "",
    endDate: "",
    sortBy: "newest",
  });

  // Fetch contact queries
  const fetchContactQueries = async (page = 1) => {
    try {
      setIsLoading(true);
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: pagination.limit.toString(),
        search: encodeURIComponent(filters.search),
        sortBy: filters.sortBy,
      });

      if (filters.startDate) queryParams.append("startDate", filters.startDate);
      if (filters.endDate) queryParams.append("endDate", filters.endDate);

      const { data } = await customFetch.get(
        `/contact-queries?${queryParams.toString()}`
      );
      console.log({ data });

      setContactQueries(data.contacts || []);
      // console.log({ pagi: data.pagination });
      setPagination({
        currentPage: data.currentPage || 1,
        totalPages: data.totalPages || 1,
        totalQueries: data.totalDocs || 0,
        limit: pagination.limit,
      });
    } catch (error) {
      console.error("Fetch contact queries error:", error);
      toast.error("Failed to fetch contact queries");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (contactId) => {
    if (window.confirm("Are you sure you want to delete this contact query?")) {
      try {
        setIsDeleting(true);
        await customFetch.delete(`/contact-queries/${contactId}`);
        toast.success("Contact query deleted successfully");
        fetchContactQueries(pagination.currentPage);
      } catch (error) {
        console.error("Failed to delete contact query:", error);
        toast.error("Failed to delete contact query");
      } finally {
        setIsDeleting(false);
      }
    }
  };

  // Sync filters with URL params
  useEffect(() => {
    const newFilters = {
      search: searchParams.get("search") || "",
      startDate: searchParams.get("startDate") || "",
      endDate: searchParams.get("endDate") || "",
      sortBy: searchParams.get("sortBy") || "newest",
    };
    setFilters(newFilters);
  }, [searchParams]);

  // Fetch data when filters change
  useEffect(() => {
    fetchContactQueries(1);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => {
      const newFilters = { ...prev, [key]: value };
      const queryParams = new URLSearchParams();
      if (newFilters.search) queryParams.set("search", newFilters.search);
      if (newFilters.sortBy !== "newest")
        queryParams.set("sortBy", newFilters.sortBy);
      if (newFilters.startDate)
        queryParams.set("startDate", newFilters.startDate);
      if (newFilters.endDate) queryParams.set("endDate", newFilters.endDate);
      router.push(`?${queryParams.toString()}`, { scroll: false });
      return newFilters;
    });
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      startDate: "",
      endDate: "",
      sortBy: "newest",
    });
    router.push("?", { scroll: false });
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchContactQueries(newPage);
    }
  };

  const hasActiveFilters =
    filters.search ||
    filters.startDate ||
    filters.endDate ||
    filters.sortBy !== "newest";

  return (
    <div className="">
      <div className="relative flex items-center gap-2 justify-between mb-6">
        <Filters
          filters={filters}
          clearFilters={clearFilters}
          handleFilterChange={handleFilterChange}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          hasActiveFilters={hasActiveFilters}
        />
        <h1 className="text-3xl font-serif text-gray-800">Contact Queries</h1>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <LoadingSpinner />
          </div>
        ) : (
          <>
            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Full name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Phone
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Message
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {contactQueries.length === 0 ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-6 py-12 text-center text-gray-500"
                      >
                        No contact queries found
                      </td>
                    </tr>
                  ) : (
                    contactQueries.map((item) => (
                      <tr key={item._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-medium text-gray-800">
                            {`${item.firstName} ${item.lastName}` || "-"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-medium text-gray-800">
                            {item.phone || "-"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-medium text-gray-800 line-clamp-2">
                            {item.message || "-"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-gray-600">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <div className="flex gap-3 items-center justify-end">
                            <div className="relative group">
                              <button
                                onClick={() => {
                                  setSelectedContact(item);
                                  setIsModalOpen(true);
                                }}
                                disabled={isDeleting}
                                className="cursor-pointer text-black hover:text-primary transition-colors p-1 rounded-full hover:bg-[var(--primary)/10]"
                                aria-label="View details"
                              >
                                <Eye size={24} />
                                <span className="sr-only">View</span>
                              </button>
                              <div className="z-50 absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-xs rounded-md py-1 px-2 whitespace-nowrap shadow-lg">
                                View details
                              </div>
                            </div>
                            <div className="relative group">
                              <button
                                onClick={() => handleDelete(item._id)}
                                disabled={isDeleting}
                                className="cursor-pointer text-red-600 hover:text-red-800 transition-colors p-1 rounded-full hover:bg-red-50"
                                aria-label="Delete contact query"
                              >
                                {isDeleting ? (
                                  <LoadingSpinner width={4} height={4} />
                                ) : (
                                  <Trash2 size={18} />
                                )}
                                <span className="sr-only">Delete</span>
                              </button>
                              <div className="z-50 absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-xs rounded-md py-1 px-2 whitespace-nowrap shadow-lg">
                                Delete Contact Query
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {contactQueries.length > 0 && (
              <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                <div className="flex-1 flex justify-between sm:hidden">
                  <button
                    onClick={() => handlePageChange(pagination.currentPage - 1)}
                    disabled={pagination.currentPage === 1}
                    className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => handlePageChange(pagination.currentPage + 1)}
                    disabled={pagination.currentPage === pagination.totalPages}
                    className="z-5 ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-700">
                      Showing{" "}
                      <span className="font-medium">
                        {(pagination.currentPage - 1) * pagination.limit + 1}
                      </span>{" "}
                      to{" "}
                      <span className="font-medium">
                        {Math.min(
                          pagination.currentPage * pagination.limit,
                          pagination.totalQueries
                        )}
                      </span>{" "}
                      of{" "}
                      <span className="font-medium">
                        {pagination.totalQueries}
                      </span>{" "}
                      results
                    </p>
                  </div>
                  <div>
                    <nav
                      className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                      aria-label="Pagination"
                    >
                      <button
                        onClick={() =>
                          handlePageChange(pagination.currentPage - 1)
                        }
                        disabled={pagination.currentPage === 1}
                        className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span className="sr-only">Previous</span>
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      </button>

                      {/* Page Numbers */}
                      {Array.from(
                        { length: pagination.totalPages },
                        (_, i) => i + 1
                      ).map((page) => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                            page === pagination.currentPage
                              ? "z-10 bg-[var(--primary)] border-[var(--primary)] text-white"
                              : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
                          }`}
                        >
                          {page}
                        </button>
                      ))}

                      <button
                        onClick={() =>
                          handlePageChange(pagination.currentPage + 1)
                        }
                        disabled={
                          pagination.currentPage === pagination.totalPages
                        }
                        className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span className="sr-only">Next</span>
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </nav>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {isModalOpen && (
        <ReadFullContactQueryModal
          onClose={() => setIsModalOpen(false)}
          name={selectedContact?.name}
          message={selectedContact?.message}
          phone={selectedContact?.phone}
          email={selectedContact?.email}
        />
      )}
    </div>
  );
}

export default function ContactQueriesWrapper() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <ContactQueriesContent />
    </Suspense>
  );
}
