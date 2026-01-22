"use client";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

import { customFetch } from "@/utils/customFetch";
import { FiTrash2 } from "react-icons/fi";
import { ImageGridSkeleton } from "@/components/admin/gallery/image-grid-skeleton";
import { UploadImages } from "@/components/admin/gallery/upload-images";

const GalleryAdmin = () => {
  const { toast } = useToast();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImages, setSelectedImages] = useState([]);
  const [selectedType, setSelectedType] = useState("");
  const [uploadFiles, setUploadFiles] = useState([]);
  const [uploadType, setUploadType] = useState("");
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [imagesByType, setImagesByType] = useState([]);
  const [categories, setCategories] = useState([]);

  // Fetch all images
  const fetchImages = async (page = 1, type = "") => {
    try {
      setLoading(true);
      const params = {
        page: page.toString(),
        limit: "20",
        ...(type && { type }),
      };

      const { data } = await customFetch.get("/gallery", { params });
      if (data) {
        setImages(data.data.images);
        setImagesByType(data.data.imagesByType);
        setTotalPages(data.data.pagination.totalPages);
        setCurrentPage(data.data.pagination.currentPage);
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch images",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error fetching images:", error);
      toast({
        title: "Error",
        description: "Error fetching images",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories dynamically from API
  const fetchCategories = async () => {
    try {
      const { data } = await customFetch.get("/categories");
      if (data) {
        setCategories(data.data || data);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast({
        title: "Error",
        description: "Error fetching categories",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchImages(currentPage, selectedType);
  }, [currentPage, selectedType]);

  // Handle file selection for upload
  const handleFileSelection = (e) => {
    const files = Array.from(e.target.files);
    setUploadFiles(files);
  };

  // Upload images
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!uploadType) {
      toast({
        title: "Error",
        description: "Please select an image type",
        variant: "destructive",
      });
      return;
    }

    if (uploadFiles.length === 0) {
      toast({
        title: "Error",
        description: "Please select at least one image",
        variant: "destructive",
      });
      return;
    }

    if (uploadFiles.length > 15) {
      toast({
        title: "Error",
        description: "Please select less than 15 images at a time",
        variant: "destructive",
      });
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("type", uploadType);

      uploadFiles.forEach((file) => {
        formData.append("images", file);
      });

      const { data } = await customFetch.post("/gallery", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (data) {
        toast({
          title: "Success",
          description: `Successfully uploaded ${data.count} images`,
        });
        setUploadFiles([]);
        setUploadType("");
        document.getElementById("file-upload").value = "";
        fetchImages(currentPage, selectedType);
      } else {
        toast({
          title: "Error",
          description: data.message || "Failed to upload images",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error uploading images:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || "Error uploading images",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  // Delete single image
  const handleDeleteSingle = async (imageId) => {
    if (!confirm("Are you sure you want to delete this image?")) return;

    try {
      setDeleting(true);
      const { data } = await customFetch.delete(`/gallery/${imageId}`);

      if (data) {
        toast({
          title: "Success",
          description: "Image deleted successfully",
        });
        setImages(images.filter((img) => img._id !== imageId));
        setSelectedImages(selectedImages.filter((id) => id !== imageId));
      } else {
        toast({
          title: "Error",
          description: data.message || "Failed to delete image",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error deleting image:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || "Error deleting image",
        variant: "destructive",
      });
    } finally {
      setDeleting(false);
    }
  };

  // Delete multiple images
  const handleBulkDelete = async () => {
    if (selectedImages.length === 0) {
      toast({
        title: "Error",
        description: "Please select images to delete",
        variant: "destructive",
      });
      return;
    }

    if (
      !confirm(
        `Are you sure you want to delete ${selectedImages.length} images?`
      )
    )
      return;

    try {
      setDeleting(true);
      const { data } = await customFetch.delete("/gallery/bulk", {
        data: { imageIds: selectedImages },
      });
      if (data) {
        toast({
          title: "Success",
          description: `Successfully deleted ${data.deletedCount} images`,
        });
        setImages(images.filter((img) => !selectedImages.includes(img._id)));
        setSelectedImages([]);
      } else {
        toast({
          title: "Error",
          description: data.message || "Failed to delete images",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error deleting images:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || "Error deleting images",
        variant: "destructive",
      });
    } finally {
      setDeleting(false);
    }
  };

  // Handle image selection
  const handleImageSelect = (imageId) => {
    setSelectedImages((prev) =>
      prev.includes(imageId)
        ? prev.filter((id) => id !== imageId)
        : [...prev, imageId]
    );
  };

  // Select all images
  const handleSelectAll = () => {
    if (selectedImages.length === images.length) {
      setSelectedImages([]);
    } else {
      setSelectedImages(images.map((img) => img._id));
    }
  };

  const cleanedCategories = categories.map((category) => category.name);

  return (
    <div>
      <div className="">
        {/* Header */}
        <div className="mb-8 bg-white shadow-sm p-2 rounded-lg">
          <h1 className="text-3xl font-serif text-gray-800">Gallery Admin</h1>
          <p className="mt-2 text-gray-600">Manage your hotel gallery images</p>
        </div>

        {/* Upload Section */}
        <UploadImages
          imageTypes={cleanedCategories}
          handleUpload={handleUpload}
          handleFileSelection={handleFileSelection}
          uploadFiles={uploadFiles}
          setUploadFiles={setUploadFiles}
          uploadType={uploadType}
          setUploadType={setUploadType}
          uploading={uploading}
        />

        {/* Filters and Actions */}
        <div className="bg-white rounded-lg shadow-xs p-4 mb-3 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <select
                value={selectedType}
                onChange={(e) => {
                  setSelectedType(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Types</option>
                {categories.map((category) => (
                  <option
                    key={category._id || category.name || category}
                    value={category.name || category}
                  >
                    {category.name || category}
                  </option>
                ))}
              </select>

              <button
                onClick={handleSelectAll}
                className="px-4 py-2 p-4 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                {selectedImages.length === images.length
                  ? "Deselect All"
                  : "Select All"}
              </button>

              {imagesByType.length > 0 && (
                <div className="flex gap-4 ml-auto">
                  {imagesByType.map((typeData) => (
                    <div key={typeData._id} className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {typeData.count}
                      </div>
                      <div className="text-sm text-gray-600">{typeData._id}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          {selectedImages.length > 0 && (
            <div className="flex items-end justify-end space-x-4">
              <span className="text-sm text-gray-600">
                {selectedImages.length} selected
              </span>
              <button
                onClick={handleBulkDelete}
                disabled={deleting}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete Selected"}
              </button>
            </div>
          )}
        </div>

        {/* Images Grid */}
        {loading ? (
          <div className="">
            <ImageGridSkeleton />
          </div>
        ) : (
          <>
            {images.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No images found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {images.map((image) => (
                  <div
                    key={image._id}
                    className="bg-white rounded-lg shadow-xs overflow-hidden"
                  >
                    <div className="relative">
                      <img
                        src={`${process.env.NEXT_PUBLIC_API_URL}/${image.url}`}
                        alt={`${image.type} image`}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-2 left-2">
                        <input
                          type="checkbox"
                          checked={selectedImages.includes(image._id)}
                          onChange={() => handleImageSelect(image._id)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                      </div>
                      <div className="absolute top-2 right-2">
                        <button
                          onClick={() => handleDeleteSingle(image._id)}
                          disabled={deleting}
                          className="bg-red-600 text-white p-1 rounded-full hover:bg-red-700 disabled:opacity-50"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                          {image.type}
                        </span>
                        <div className="text-xs text-gray-500">
                          {new Date(image.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <div className="flex space-x-2">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                    className="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Previous
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-2 border rounded-md ${
                          currentPage === page
                            ? "bg-blue-600 text-white border-blue-600"
                            : "border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )}

                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default GalleryAdmin;
