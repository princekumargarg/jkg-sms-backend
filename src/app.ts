
// src/app.ts
import express, { Application, Request, Response, NextFunction } from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";

import { NotFoundError } from "./utils/errors"; // custom error
import routes from "./routes"; // main routes index

const app: Application = express();

// ----------------------
// 🔹 Middleware
// ----------------------
app.use(helmet());              // security headers
app.use(cors());                // cross-origin support
app.use(compression());         // gzip compression
app.use(express.json());        // parse JSON body
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));         // request logger

// ----------------------
// 🔹 Routes
// ----------------------
app.get("/", (req: Request, res: Response) => {
    res.json({ message: "School ERP API running 🚀" });
});

app.use("/api", routes); // mount all module routes under /api

// ----------------------
// 🔹 404 Handler
// ----------------------
app.use((req: Request, res: Response, next: NextFunction) => {
    next(new NotFoundError("Route not found"));
});

// ----------------------
// 🔹 Error Handler
// ----------------------
app.use(
    (err: any, req: Request, res: Response, next: NextFunction) => {
        console.error(err);

        const status = err.statusCode || 500;
        res.status(status).json({
            success: false,
            message: err.message || "Internal Server Error",
        });
    }
);

export default app;
