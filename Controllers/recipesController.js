import recipes from "../Models/recipesSchema.js";

//creating a recipes

export const createRecipe = async (req, res) => {
  try {
    //method 2
    const newRecipe = new recipes(req.body); //req.body and assign in a single line.
    await newRecipe.save();
    res
      .status(200)
      .json({ message: "The recipe is created Successfully", data: newRecipe });
  } catch (error) {
    res.status(503).json({
      message: "Cannot Create the recipe , Error in creating the recipe",
    });
  }
};

//Get All recipe in recipes

export const getAllRecipe = async (req, res) => {
  try {
    const allRecipe = await recipes.find();
    res
      .status(200)
      .json({ message: "All the recipes got successfully", data: allRecipe });
  } catch (error) {
    res.status(503).json({
      message: "Cannot get all  recipe , Error in getting the recipe",
    });
  }
};

//get Recipe by id

export const getById = async (req, res) => {
  try {
    const recipeId = req.params.id;
    const findRecipe = await recipes.findById(recipeId);
    if (!findRecipe) {
      return res.status(404).json({ message: "The give recipe is not found" });
    }
    res.status(200).json({
      message: "The recipe is Retrieved successfully",
      data: findRecipe,
    });
  } catch (error) {
    res.status(503).json({
      message:
        "Cannot get  recipe by Id , Error in getting the recipe by its Id",
    });
  }
};

//update recipe

export const updateRecipe = async (req, res) => {
  try {
    const recipeId = req.params.id;
    const { name, ingredients, duration } = req.body;
    const update = await recipes.findByIdAndUpdate(
      { _id: recipeId },
      { name, ingredients, duration },
      { new: true }
    );
    if (!update) {
      return res.status(404).json({ message: "Recipe is not found" });
    }
    res.status(200).json({
      message: "The recipe is updated successfully",
      data: update,
    });
  } catch (error) {
    res.status(503).json({
      message:
        "Cannot update the recipe  , Error in updating the recipe by its Id",
    });
  }
};

//Delete recipe

export const deleteRecipe = async (req, res) => {
  try {
    const recipeId = req.params.id;
    const deleted = await recipes.findByIdAndDelete({ _id: recipeId });
    if (!deleted) {
      return res.status(404).json({ message: "Recipe is not found" });
    }
    const remaining = await recipes.find();
    res.status(200).json({
      message: "The recipe is deleted successfully",
      data: remaining,
    });
  } catch (error) {
    res.status(503).json({
      message:
        "Cannot delete the recipe  , Error in deleting the recipe by its Id",
    });
  }
};
