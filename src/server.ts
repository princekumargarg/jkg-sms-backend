// src/server.ts
import dotenv from "dotenv";
import app from "./app";
import { connectDB } from "./config/db";
import redisClient from "./config/redis";

dotenv.config();

const PORT = process.env.PORT || 5000;

async function start() {
    try {
        // Connect MongoDB
        await connectDB(process.env.MONGO_URI!);
        // Connect Redis (auto-connects when imported)
        // if (process.env.REDIS_HOST!) {
        //     redisClient.on("ready", () => console.log("✅ Redis connected"));
        // }

        // Start Express server
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("❌ Failed to start server:", error);
        process.exit(1);
    }
}

void start();
