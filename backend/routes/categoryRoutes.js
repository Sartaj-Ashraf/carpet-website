import express from "express";

import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";
// import {
//   authenticateUser,
//   authorizePermissions,
// } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllCategories);                  // GET /api/categories
router.get("/:id", getCategoryById);                // GET /api/categories/:id

// Protected routes (Add your auth middleware here)
// router.use(authenticateUser);
// router.use(authorizePermissions("admin"));

router.post("/", createCategory);                   // POST /api/categories
router.put("/:id", updateCategory);                  // PUT /api/categories/:id
router.delete("/:id", deleteCategory);               // DELETE /api/categories/:id

export default router;
