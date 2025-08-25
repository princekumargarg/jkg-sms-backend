import { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Student from "../../models/student/student.model";
import Staff from "../../models/staff/staff.model";

const router = Router();

// Role Types
enum RoleType {
    SUPERADMIN = "SUPERADMIN",
    STAFF = "STAFF",
    STUDENT = "STUDENT",
}

// Superadmin static credentials
const SUPERADMIN_ID = "SAJKG321";
const SUPERADMIN_PASS = "PASSSAJKG321";

// Login Route
router.post("/login", async (req: Request, res: Response) => {
    try {
        const { role, identifier, password } = req.body;

        if (!role || !identifier || !password) {
            return res.status(400).json({ message: "Role, identifier, and password are required" });
        }

        let user: any = null;
        let payload: any = {};

        switch (role) {
            case RoleType.SUPERADMIN:
                if (identifier === SUPERADMIN_ID && password === SUPERADMIN_PASS) {
                    payload = { id: "SAJKG321", role: RoleType.SUPERADMIN };
                } else {
                    return res.status(401).json({ message: "Invalid Superadmin credentials" });
                }
                break;

            case RoleType.STAFF:
                user = await Staff.findOne({ email: identifier });
                if (!user) return res.status(404).json({ message: "Staff not found" });

                const isStaffMatch = await bcrypt.compare(password, user.password);
                if (!isStaffMatch) return res.status(401).json({ message: "Invalid credentials" });

                payload = {
                    id: user._id,
                    role: RoleType.STAFF,
                    domain: user.domain,
                    designation: user.designation,
                };
                break;

            case RoleType.STUDENT:
                user = await Student.findOne({ regno: identifier });
                if (!user) return res.status(404).json({ message: "Student not found" });

                if (user.dob !== password) {
                    return res.status(401).json({ message: "Invalid credentials" });
                }

                payload = { id: user._id, role: RoleType.STUDENT, regno: user.regno };
                break;

            default:
                return res.status(400).json({ message: "Invalid role type" });
        }

        // Sign JWT
        const token = jwt.sign(payload, process.env.JWT_SECRET || "secretkey", {
            expiresIn: "2d",
        });

        return res.json({ message: "Login successful", token, role, user: payload });
    } catch (error: any) {
        console.error("❌ Login error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

export default router;
