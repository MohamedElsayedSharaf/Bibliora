import express from "express";
import cors from "cors";
import { mongoDbURL, PORT } from "./config/config.js";
import mongoose from "mongoose";
import booksRoute from "./routes/booksRoute.js";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  }),
);

app.use(express.json());

app.use(cors());

app.use("/books", booksRoute);
const startServer = () => {
  try {
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(`❌ Failed to start server:$`, error.message);
    process.exit(1);
  }
};
startServer();
mongoose
  .connect(mongoDbURL)
  .then(() => {
    app.listen(PORT, () => {
      console.log("Database connected successfully");
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Failed to connect to MongoDB:", error.message);
    process.exit(1);
  });
