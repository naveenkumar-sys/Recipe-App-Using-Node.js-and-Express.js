import express from "express";
import {
  createRecipe,
  deleteRecipe,
  getAllRecipe,
  getById,
  updateRecipe,
} from "../Controllers/recipesController.js";

//use router in express
const router = express.Router();

//routes
router.post("/create", createRecipe);
router.get("/getAll", getAllRecipe);
router.get("/getById/:id", getById);
router.put("/update/:id", updateRecipe);
router.delete("/delete/:id", deleteRecipe);

export default router;
