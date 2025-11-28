import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./Database/dbConfig.js"; //.js for handling the error is called module not found
import router from "./Routers/recipesRouter.js";

//dotenv configuration
dotenv.config();

//express initialization
const app = express();

//default middleware
app.use(express.json());

//3rd parties middleware
app.use(cors());

//calling connectDB
connectDB();

//default route
app.get("/", (req, res) => {
  res.status(200).send("Welcome to Backend");
});

//custom route
app.use("/api/recipes", router);

//Port
const port = process.env.PORT || 5000;

//Starting server
app.listen(port, () => {
  console.log(`The server is running on ${port}`);
});
