
import http from "http";
import mongoose from "mongoose";
import dotenv from "dotenv";

import app from "./app.js";
import { initSocket, closeSocket } from "./src/config/socket.js";
import { logger } from "./src/utils/logger.js";

dotenv.config();

const PORT = process.env.PORT || 5005;

const server = http.createServer(app);

initSocket(server);

server.listen(PORT, "0.0.0.0", () => {
  logger.info(`Server running on port ${PORT}`);
});

// Graceful shutdown

let isShuttingDown = false;

const shutdown = async (signal) => {
  if (isShuttingDown) return;
  isShuttingDown = true;

  logger.warn(`${signal} received. Starting graceful shutdown...`);

  const forceShutdown = setTimeout(() => {
    logger.error("Graceful shutdown timed out.");
    process.exit(1);
  }, 10000);

  forceShutdown.unref();

  try {
    await new Promise((resolve, reject) => {
      server.close((err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    logger.info("HTTP server closed");

    if (closeSocket) {
      await closeSocket();
      logger.info("Socket.io closed");
    }

    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
      logger.info("MongoDB connection closed");
    }

    clearTimeout(forceShutdown);

    logger.info("Graceful shutdown completed");
    process.exit(0);
  } catch (err) {
    logger.error("Error during graceful shutdown", err);
    process.exit(1);
  }
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
