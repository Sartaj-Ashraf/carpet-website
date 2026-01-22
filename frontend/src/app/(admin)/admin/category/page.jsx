"use client";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

import { customFetch } from "@/utils/customFetch";
import { FiTrash2, FiEdit2 } from "react-icons/fi";

const CategoryAdmin = () => {
  const { toast } = useToast();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Fetch all categories
  const fetchCategories = async () => {
    try {
      setLoading(true);
      const { data } = await customFetch.get("/categories");
      if (data) {
        setCategories(data.data || data); 
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch categories",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast({
        title: "Error",
        description: "Error fetching categories",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle form submission for create/update
  const handleSave = async (e) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      toast({
        title: "Error",
        description: "Category name is required",
        variant: "destructive",
      });
      return;
    }

    try {
      setSaving(true);
      if (selectedCategoryId) {
        // Update category
        const { data } = await customFetch.put(
          `/categories/${selectedCategoryId}`,
          {
            name: categoryName.trim(),
          }
        );
        if (data) {
          toast({
            title: "Success",
            description: "Category updated successfully",
          });
          // Update local state
          setCategories((prev) =>
            prev.map((cat) =>
              cat._id === selectedCategoryId ? data.data || data : cat
            )
          );
        }
      } else {
        // Create category
        const { data } = await customFetch.post("/categories", {
          name: categoryName.trim(),
        });
        if (data) {
          toast({
            title: "Success",
            description: "Category created successfully",
          });
          setCategories((prev) => [data.data || data, ...prev]);
        }
      }
      // Reset form
      setCategoryName("");
      setSelectedCategoryId(null);
    } catch (error) {
      console.error("Error saving category:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to save category",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  // Edit category
  const handleEdit = (category) => {
    setSelectedCategoryId(category._id);
    setCategoryName(category.name);
  };

  // Delete category
  const handleDelete = async (categoryId) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      setDeleting(true);
      const { data } = await customFetch.delete(`/categories/${categoryId}`);
      if (data) {
        toast({
          title: "Success",
          description: "Category deleted successfully",
        });
        setCategories(categories.filter((cat) => cat._id !== categoryId));
        if (selectedCategoryId === categoryId) {
          setSelectedCategoryId(null);
          setCategoryName("");
        }
      }
    } catch (error) {
      console.log({ error });
      console.error("Error deleting category:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to delete category",
        variant: "destructive",
      });
    } finally {
      setDeleting(false);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setSelectedCategoryId(null);
    setCategoryName("");
  };

  return (
    <div>
      <div className="mb-8 bg-white shadow-sm p-4 rounded-lg">
        <h1 className="text-3xl font-serif text-gray-800 mb-2">
          Category Admin
        </h1>
        <p className="text-gray-600 mb-4">Manage your categories</p>

        {/* Form for create/update */}
        <form
          onSubmit={handleSave}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6"
        >
          <input
            type="text"
            placeholder="Category name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={saving || deleting}
          />
          <div className="flex space-x-2">
            <button
              type="submit"
              disabled={saving || deleting}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {saving
                ? selectedCategoryId
                  ? "Updating..."
                  : "Creating..."
                : selectedCategoryId
                ? "Update"
                : "Create"}
            </button>
            {selectedCategoryId && (
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving || deleting}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 disabled:opacity-50"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* List of categories */}
        {loading ? (
          <div>Loading categories...</div>
        ) : categories.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No categories found
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-xs p-4 space-y-4">
            {categories.map((category) => (
              <div
                key={category._id}
                className="flex justify-between items-center border-b border-gray-200 last:border-none pb-2"
              >
                <span className="text-lg font-medium text-gray-800">
                  {category.name}
                </span>
                <div className="flex items-center space-x-2">
                  {/* <button
                    onClick={() => handleEdit(category)}
                    disabled={saving || deleting}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit"
                  >
                    <FiEdit2 className="w-5 h-5" />
                  </button> */}
                  <button
                    onClick={() => handleDelete(category._id)}
                    disabled={saving || deleting}
                    className="text-red-600 hover:text-red-800"
                    title="Delete"
                  >
                    <FiTrash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryAdmin;
