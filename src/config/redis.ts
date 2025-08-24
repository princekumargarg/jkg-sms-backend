// src/config/redis.ts
import Redis from "ioredis";

import dotenv from "dotenv";
dotenv.config();
const redis = new Redis({
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT), // should be 13550
    username: process.env.REDIS_USER,
    password: process.env.REDIS_PASS,
});

redis.on("connect", () => {
    console.log("✅ Connected to Redis Cloud");
});

redis.on("error", (err) => {
    console.error("❌ Redis error:", err);
});

export default redis;
