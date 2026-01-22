"use client";
import React, { useState, useEffect } from "react";
import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";
import { toast } from "react-hot-toast";
import { useSearchParams } from "next/navigation";
import { customFetch } from "@/utils/customFetch";
import { LoadingSpinner } from "../../../components/shared/loading-spinner";
import {
  Camera,
  AlertCircle,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function HotelGalleryPage() {
  const searchParams = useSearchParams();
  
  // Get initial type from URL params, fallback to "Room"
  const initialType = searchParams.get("type") || "bedding";
  
  const [selectedType, setSelectedType] = useState(initialType);
  const [viewMode, setViewMode] = useState("grid");
  const [selectedImage, setSelectedImage] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: "100px",
  });

  // Fetch image types
  const {
    data: types = [],
    isLoading: typesLoading,
    isError: typesError,
    error: typesErrorData,
    refetch: refetchTypes,
  } = useQuery({
    queryKey: ["gallery-types"],
    queryFn: async () => {
      try {
        const { data } = await customFetch.get("/gallery/type");
        return data.data;
      } catch (error) {
        console.error("Error fetching gallery types:", error);
        throw error;
      }
    },
  });

  // Update selectedType when URL params change
  useEffect(() => {
    const typeFromUrl = searchParams.get("type");
    if (typeFromUrl && typeFromUrl !== selectedType) {
      setSelectedType(typeFromUrl);
    }
  }, [searchParams]);

  // Infinite query for images
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["gallery-images", selectedType],
    queryFn: async ({ pageParam = 1 }) => {
      try {
        const params = {
          page: pageParam.toString(),
          limit: "12",
          type: selectedType,
        };
        const { data } = await customFetch.get("/gallery", { params });

        const responseData = {
          images: data.data?.images || [],
          currentPage: pageParam,
          numOfPages: data.data?.pagination?.totalPages || 1,
          totalPages: data.data?.pagination?.totalPages || 1,
          hasMore: data.data?.pagination?.hasNextPage || false,
        };
        return responseData;
      } catch (error) {
        throw error;
      }
    },
    getNextPageParam: (lastPage) => {
      return lastPage.currentPage < lastPage.numOfPages
        ? lastPage.currentPage + 1
        : undefined;
    },
    initialPageParam: 1,
    enabled: !!selectedType, // Only run query when selectedType is set
    onError: (error) => {
      console.error("Infinite query error:", error);
      toast.error("Failed to load images");
    },
  });

  const images = data?.pages?.flatMap((page) => page.images || []) || [];

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage && !isLoading) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading]);

  const handleTypeChange = (newType) => {
    setSelectedType(newType);
    // Update URL without page reload
    const url = new URL(window.location.href);
    url.searchParams.set("type", newType);
    url.searchParams.set("page", "1");
    url.searchParams.set("limit", "12");
    window.history.pushState({}, "", url);
  };

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateLightbox = (direction) => {
    const newIndex =
      direction === "next"
        ? (lightboxIndex + 1) % images.length
        : (lightboxIndex - 1 + images.length) % images.length;

    setLightboxIndex(newIndex);
    setSelectedImage(images[newIndex]);
  };

  useEffect(() => {
    if (typesError) {
      console.error("Types error:", typesErrorData);
      toast.error("Failed to load gallery types");
    }
    if (isError) {
      console.error("Images error:", error);
    }
  }, [typesError, typesErrorData, isError, error]);

  // Set default type from available types if current type is not in the list
  useEffect(() => {
    if (types.length > 0 && !types.find((type) => type._id === selectedType)) {
      setSelectedType(types[0]._id);
    }
  }, [types, selectedType]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!selectedImage) return;

      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigateLightbox("prev");
      if (e.key === "ArrowRight") navigateLightbox("next");
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [selectedImage, lightboxIndex]);

  const ImageSkeleton = () => (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse">
      <div className="aspect-[4/3] bg-gray-200"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
    </div>
  );

  return (
    <div className="min-h-screen container mx-auto py-1">
      {/* Navigation Tabs with Pills Design */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50">
        <div className="container px-6 py-4">
          <div className="flex items-center overflow-x-auto scrollbar-hide justify-between">
            <div className="flex items-center gap-2 scrollbar-hide">
              {typesLoading ? (
                <div className="flex space-x-3">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="h-10 w-24 bg-gray-200 rounded-full animate-pulse"
                    />
                  ))}
                </div>
              ) : typesError ? (
                <div className="flex items-center text-red-500 text-sm bg-red-50 px-4 py-2 rounded-full">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Failed to load categories
                </div>
              ) : (
                types.map((type) => (
                  <button
                    key={type._id}
                    onClick={() => handleTypeChange(type._id)}
                    className={`capitalize px-4 py-2.5 text-sm font-medium rounded-full transition-all duration-300 whitespace-nowrap ${
                      selectedType === type._id
                        ? "bg-gradient-to-r from-[#d2af5d] to-[#d2af5d] text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {type._id}
                    <span className="ml-2 text-xs opacity-75">
                      ({type.count || 0})
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {isLoading ? (
          <div
            className={`grid gap-6 ${
              viewMode === "grid"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "columns-1 md:columns-2 lg:columns-3 xl:columns-4"
            }`}
          >
            {Array.from({ length: 12 }).map((_, index) => (
              <ImageSkeleton key={index} />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              Oops! Something went wrong
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {error?.message ||
                "We couldn't load the images. Please check your connection and try again."}
            </p>
            <button
              onClick={() => refetch()}
              className="bg-gradient-to-r from-[var(--gold-600)] to-[var(--gold-600)] text-white px-8 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all transform hover:scale-105"
            >
              Try Again
            </button>
          </div>
        ) : images.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
              <Camera className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              No images found
            </h3>
            <p className="text-gray-600">
              There are no images in the {selectedType} category yet.
            </p>
          </div>
        ) : (
          <>
            {/* Image Grid */}
            <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6">
              {images.map((image, index) => (
                <div
                  key={`${image._id || image.id}-${index}`}
                  className="w-full group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer transform hover:scale-[1.02] break-inside-avoid mb-6"
                  onClick={() => openLightbox(image, index)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={`${process.env.NEXT_PUBLIC_API_URL}/${image?.url}`}
                      alt={
                        image.title || image.alt || `Gallery image ${index + 1}`
                      }
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                      onError={(e) => {
                        console.error("Image failed to load:", image?.url);
                        // e.target.src = "/api/placeholder/300/200";
                      }}
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        {image.title && (
                          <h4 className="text-white font-semibold text-lg mb-1 drop-shadow-lg">
                            {image.title}
                          </h4>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="text-white/80 text-sm">
                            {selectedType}
                          </span>
                          <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                            <Maximize2 className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Loading More Indicator */}
            <div ref={ref} className="flex justify-center mt-12 py-8">
              {isFetchingNextPage && (
                <div className="flex items-center justify-center bg-white rounded-full px-6 py-3 shadow-lg">
                  <LoadingSpinner />
                  <span className="ml-3 text-gray-600 font-medium">
                    Loading more images...
                  </span>
                </div>
              )}
            </div>
            {/* End of Results */}
            {!hasNextPage && images.length > 0 && (
              <div className="text-center">
                <div className="inline-flex items-center px-6 py-3 bg-gray-200 rounded-full text-gray-600">
                  <span>Contact now to buy</span>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modern Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-60 bg-white/10 backdrop-blur-sm text-white rounded-full p-3 hover:bg-white/20 transition-all"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Buttons */}
          <button
            onClick={() => navigateLightbox("prev")}
            className="absolute left-6 z-60 bg-white/10 backdrop-blur-sm text-white rounded-full p-3 hover:bg-white/20 transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={() => navigateLightbox("next")}
            className="absolute right-6 z-60 bg-white/10 backdrop-blur-sm text-white rounded-full p-3 hover:bg-white/20 transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image */}
          <div className="max-w-7xl max-h-full mx-auto p-6">
            <img
              src={`${process.env.NEXT_PUBLIC_API_URL}/${selectedImage.url}`}
              alt={selectedImage.title || selectedImage.alt || "Gallery image"}
              className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
            />

            {/* Image Info */}
            {selectedImage.title && (
              <div className="text-center mt-6">
                <h3 className="text-white text-xl font-semibold mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-white/60 text-sm">
                  {lightboxIndex + 1} of {images.length} • {selectedType}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}