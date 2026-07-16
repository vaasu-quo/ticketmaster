import Redis from "ioredis";

// Replace with your actual Redis connection details
export const redis = new Redis({
  host: "localhost",
  port: 6379,
  password: "your_password",
});

redis.on("connect", () => console.log("Connected to Redis"));
redis.on("error", (err: Error) => console.error("Redis Client Error", err));
