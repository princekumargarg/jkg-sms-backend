import { Router, Request, Response } from "express";
import Student from "../../models/student/student.model"; // <-- assumes you have a Mongoose model
// import { authMiddleware, roleMiddleware } from "../middleware/auth"; // optional for RBAC

const router = Router();

router.post("/", async (req: Request, res: Response) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).json(student);
    } catch (err: any) {
        res.status(400).json({ error: err.message });
    }
});


router.get("/:id", async (req: Request, res: Response) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.json(student);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});


router.put("/:id", async (req: Request, res: Response) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.json(student);
    } catch (err: any) {
        res.status(400).json({ error: err.message });
    }
});

router.delete("/:id", async (req: Request, res: Response) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.json({ message: "Student deleted successfully" });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
