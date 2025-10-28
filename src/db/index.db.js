import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    ); // variable connectionInstance holds a return object
    console.log("\nlog> MongoDB connected!!");
    console.log(`log> DB HOST: ${connectionInstance.connection.host}`);
    // console.log(`log> connectionInstance = `);
    // console.log(connectionInstance);
  } catch (error) {
    console.log("\nlog> MongoDB connection FAILED!!!\n->\n", error);
    process.exit(1);
  }
};

export default connectDB;
