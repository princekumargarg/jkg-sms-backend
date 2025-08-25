import Student from "../models/student/student.model";

/**
 * Generate a unique registration number
 * Format: REG<year>-XXX
 * Example: REG2025-001
 */
export const generateRegNo = async (): Promise<string> => {
    const year = new Date().getFullYear();

    // Find the last student of this year
    const lastStudent = await Student.findOne({
        regno: new RegExp(`^REG${year}-`),
    })
        .sort({ createdAt: -1 })
        .lean();

    let nextNumber = 1;
    if (lastStudent && lastStudent.regno) {
        const lastNumber = parseInt(lastStudent.regno.split("-")[1]);
        if (!isNaN(lastNumber)) nextNumber = lastNumber + 1;
    }

    const paddedNumber = String(nextNumber).padStart(3, "0");
    return `REG${year}-${paddedNumber}`;
};

/**
 * Generate a unique admission number
 * Format: ADM<year>-XXX
 * Example: ADM2025-001
 */
export const generateAddno = async (): Promise<string> => {
    const currentYear = new Date().getFullYear();

    // Count how many students already admitted this year
    const count = await Student.countDocuments({
        addno: { $regex: `^ADM${currentYear}` },
    });

    return `ADM${currentYear}-${String(count + 1).padStart(3, "0")}`;
};
