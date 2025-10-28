// require("dotenv").config({ path: "./env" });
import dotenv from "dotenv";
import connectDB from "./db/index.db.js";
import { app } from "./app.js";

dotenv.config({
  path: "./env",
});

const PORT = process.env.PORT || 8000;

connectDB()
  .then(() => {
    // TODO: add error handling; refer below commented code
    app.listen(PORT, () => {
      console.log(`log> Server is running at port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("log> MongoDB connection FAILED!!!");
    console.log("log> Error:", err);
  });

/*
// require("dotenv").config({ path: "./env" });
import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import express from "express";

const app = express();

;( async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("errror", () => {
            console.log("\nlog> ERRR: ", error);
            throw error
        })
        app.listen(process.env.PORT, () => {
            console.log(`\nlog> App is listening on port ${process.env.PORT}`);
        })
    }
    catch (error) {
        console.error("\nlog> ERROR: ", error)
        throw err
    }
} )();
*/
