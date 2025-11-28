import mongoose from "mongoose";
import dotenv from "dotenv";

//dotenv config
dotenv.config();

//why here are async means for uploading into clouds it take time so we are provide async function
const connectDB = async () => {
  try {
    //we use await for handle async and connecting mongoose with .env because the connection string comes from .env
    await mongoose.connect(process.env.MONGODB_URL);
  } catch (error) {
    console.log(error);
  }
};

export default connectDB;
