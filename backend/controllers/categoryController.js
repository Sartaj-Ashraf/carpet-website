import Category from "../models/categoryModel.js";
import { badRequestErr, NotFoundErr } from "../errors/customErors.js";
import Gallery from "../models/gallery.js";

// @desc    Create a new category
// @route   POST /api/categories
// @access  Private/Admin
export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) throw new badRequestErr("Category name is required");

    // Check for duplicate category name
    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      throw new badRequestErr("Category with this name already exists");
    }

    const category = new Category({ name });
    await category.save();

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });
  } catch (error) {
    console.error("Error creating category:", error);
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to create category",
    });
  }
};

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: categories,
      count: categories.length,
    });
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch categories",
    });
  }
};

// @desc    Get category by ID
// @route   GET /api/categories/:id
// @access  Public
export const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);
    if (!category) throw new NotFoundErr("Category not found");

    res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    console.error("Error fetching category by ID:", error);
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch category",
    });
  }
};

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Private/Admin
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!name) throw new badRequestErr("Category name is required");

    const category = await Category.findById(id);
    if (!category) throw new NotFoundErr("Category not found");

    // Check if new name already exists in another category
    const duplicate = await Category.findOne({ name, _id: { $ne: id } });
    if (duplicate) {
      throw new badRequestErr("Another category with this name already exists");
    }

    category.name = name;
    const updatedCategory = await category.save();

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: updatedCategory,
    });
  } catch (error) {
    console.error("Error updating category:", error);
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to update category",
    });
  }
};

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Private/Admin
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);

    if (!category) throw new NotFoundErr("Category not found");

    // Check if any gallery images are linked to this category
    const linkedImages = await Gallery.findOne({ type: category.name });
    if (linkedImages) {
      throw new badRequestErr(
        "Cannot delete category with images. Please remove images first."
      );
    }

    await Category.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting category:", error);
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to delete category",
    });
  }
};
