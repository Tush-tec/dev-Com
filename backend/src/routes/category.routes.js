import express from "express";
import {
  createCategory,
  getCategory,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controller/category.controller.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.route("/create-category").post(authMiddleware, createCategory);

router.route("/get-categaory").get(getCategory);

router.route("/:categoryId").get(getCategoryById);

router.route("/:categoryId").put(authMiddleware, updateCategory);

router.route("/:categoryId").delete(authMiddleware, deleteCategory);

export default router;
