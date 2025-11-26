import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";
import logger from "./utils/logger.js";

import healthRoutes from "./api/health/health.js";

dotenv.config({ quiet: true });

const app = express();
const PORT = process.env.PORT || 3000;

// CORS configuration (recommended)
const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

// Logger middleware
app.use(logger);

// Mount routes /api
app.use("/api/health", healthRoutes);

// Not Found handler
app.use(notFoundHandler);

// Centralized error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});