import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import booksRoute from "./routes/booksRoute.js";
import registerRoute from "./routes/registerRoute.js";
import loginRoute from "./routes/loginRoute.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/books", booksRoute);
app.use("/auth", registerRoute);
app.use("/auth", loginRoute);

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    app.listen( 3000, () => {
      console.log("✅ Database connected");
      console.log(`Server is running on port ${process.env.PORT || 3000} 🚀`);
    });
  }).catch((err) => {
    console.error("❌ Database connection failed:", err.message);
  });

