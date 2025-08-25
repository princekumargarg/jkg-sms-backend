import Student from "../../models/student/student.model";
import { IEnrollment, IStudent, StudentStatus } from "./student.types";

import { generateRegNo, generateAddno } from "../../utils/generate";
// Helper function to generate registration number


export const createStudent = async (studentData: Partial<IStudent>): Promise<IStudent> => {
    // Generate registration number automatically

    const existing = await Student.findOne({ adharno: studentData.adharno });
    if (existing) {
        throw new Error("Student with this Aadhaar already exists");
    }
    const regno = await generateRegNo();

    const newStudent = new Student({
        ...studentData,
        regno,
        status: StudentStatus.Registered, // default
    });

    return newStudent.save();
};

export const addEnrollment = async (
    regno: string,
    enrollmentData: IEnrollment
): Promise<IStudent | null> => {
    const student = await Student.findOne({ regno });
    if (!student) {
        throw new Error("Student not found");
    }

    // Assign unique admission number if not already assigned
    if (!student.addno) {
        let addno: string;
        let exists = true;

        // Ensure uniqueness (edge case: concurrency)
        do {
            addno = await generateAddno();
            exists = !!(await Student.exists({ addno })); // convert to boolean
            if (!exists) {
                student.addno = addno;
            }
        } while (exists);

        student.addno = addno;
    }

    // Prevent duplicate enrollment (by class/session/etc.)
    const alreadyEnrolled = student.enrollments.some(
        (enr) =>
            enr.class === enrollmentData.class &&
            enr.section === enrollmentData.section
    );

    if (alreadyEnrolled) {
        throw new Error("Student already enrolled in this class/session");
    }

    // Push new enrollment
    student.enrollments.push(enrollmentData);

    // Update student status
    student.status = StudentStatus.Admitted;

    return await student.save();
};

export const getStudentByAddno = async (addno: string) => {
    return await Student.findOne({ addno });
};

export const getStudents = async (): Promise<IStudent[]> => {
    return Student.find().lean();
};

export const getStudentById = async (id: string): Promise<IStudent | null> => {
    return Student.findById(id).lean();
};

export const updateStudent = async (id: string, updateData: Partial<IStudent>): Promise<IStudent | null> => {
    return Student.findByIdAndUpdate(id, updateData, { new: true });
};

export const deleteStudent = async (id: string): Promise<IStudent | null> => {
    return Student.findByIdAndDelete(id);
};
