import { Request, Response } from "express";
import * as StudentService from "./student.service";
import { IEnrollment, IStudent } from "./student.types";

export const createStudent = async (req: Request, res: Response) => {
    try {
        const student = await StudentService.createStudent(req.body);
        res.status(201).json({
            success: true,
            data: student,
            message: "Student created successfully",
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to create student",
        });
    }
};

export const getStudents = async (_req: Request, res: Response) => {
    const students = await StudentService.getStudents();
    res.json({ success: true, data: students });
};

export const getStudentByAddno = async (req: Request, res: Response) => {
    try {
        const student = await StudentService.getStudentByAddno(req.params.addno);
        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }
        res.json({ success: true, data: student });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error",
            error: error instanceof Error ? error.message : error,
        });
    }
};

export const updateStudent = async (req: Request, res: Response) => {
    try {
        const updatedStudent = await StudentService.updateStudent(req.params.id, req.body);
        if (!updatedStudent) return res.status(404).json({ success: false, message: "Student not found" });
        res.json({ success: true, data: updatedStudent });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const deleteStudent = async (req: Request, res: Response) => {
    try {
        const deletedStudent = await StudentService.deleteStudent(req.params.id);
        if (!deletedStudent) return res.status(404).json({ success: false, message: "Student not found" });
        res.json({ success: true, data: deletedStudent });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const addEnrollment = async (req: Request, res: Response) => {
    try {
        const regno = req.params.regno;
        const enrollmentData = req.body; // Should match IEnrollment

        const updatedStudent = await StudentService.addEnrollment(regno, enrollmentData);

        res.status(200).json({
            success: true,
            data: updatedStudent,
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message || "Failed to add enrollment",
        });
    }
};
