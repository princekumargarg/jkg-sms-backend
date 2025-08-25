import { Request, Response, NextFunction } from "express";

// Define Role type with capitalized values
export type Role = "SUPERADMIN" | "STAFF" | "STUDENT";

export const roleMiddleware = (allowedRoles: Role[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            // assume user object is already attached to req by authMiddleware
            const user = (req as any).user;

            if (!user) {
                return res.status(401).json({ message: "Unauthorized: No user found" });
            }

            // if user role is in allowedRoles
            if (allowedRoles.includes(user.role)) {
                return next();
            }

            return res.status(403).json({ message: "Forbidden: Insufficient role" });
        } catch (err) {
            return res.status(500).json({ message: "Server error", error: err });
        }
    };
};
