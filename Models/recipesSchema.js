import mongoose from "mongoose";

//this schema comes from mongoose Schema
const recipeSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  ingredients: {
    type: String,
    required: true,
  },
  duration: {
    type: String,
    required: true,
  },
});

//here we are creating the collection , provide the collection and data comes from above Schema
const recipes = mongoose.model("recipes", recipeSchema);

export default recipes;
