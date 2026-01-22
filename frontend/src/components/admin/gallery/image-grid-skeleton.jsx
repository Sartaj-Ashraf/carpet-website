import React from "react";

export function ImageGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, index) => (
        <div
          key={index}
          className="bg-gray-200 rounded-lg shadow-xs overflow-hidden animate-pulse"
        >
          <div className="relative">
            <div className="w-full h-48 bg-gray-300" />
            <div className="absolute top-2 left-2">
              <div className="h-4 w-4 bg-gray-300 rounded" />
            </div>
            <div className="absolute top-2 right-2">
              <div className="h-6 w-6 bg-gray-300 rounded-full" />
            </div>
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="h-5 bg-gray-300 rounded w-16" />
              <div className="h-4 bg-gray-300 rounded w-20" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
