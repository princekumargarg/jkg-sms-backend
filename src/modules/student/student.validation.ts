import { z } from "zod";

// Schema for nested Registration Fee
const registrationFeeSchema = z.object({
    amount: z.number().min(0, "Amount cannot be negative").optional(),
    paymentDate: z.string().optional(), // YYYY-MM-DD format
    transactionId: z.string().optional(),
    receiptNo: z.string().optional(),
});

// Schema for nested Enrollment
const enrollmentSchema = z.object({
    academicYear: z.string().min(1, "Academic year is required"),
    class: z.string().min(1, "Class is required"),
    rollNo: z.string().optional(),
    dateOfAdmission: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
    dateOfPromotion: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    status: z.enum(["Active", "Promoted", "Passed", "Left"]).optional(),
});

// Create Student Schema
export const createStudentSchema = z.object({
    body: z.object({
        // regno: z.string().min(1, "Registration number is required"),
        // addno: z.string().optional(),
        class: z.string().min(1, "Class is required"),
        medium: z.string().optional(),
        fname: z.string().min(2, "First name must be at least 2 characters"),
        mname: z.string().optional(),
        lname: z.string().min(2, "Last name must be at least 2 characters"),
        dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "DOB must be in YYYY-MM-DD format").optional(),
        dobday: z.string().optional(),
        dobmonth: z.string().optional(),
        dobyear: z.string().optional(),
        fathername: z.string().min(2, "Father name is required").optional(),
        mothername: z.string().min(2, "Mother name is required").optional(),
        mobileno: z.string().regex(/^\d{10}$/, "Mobile number must be 10 digits").optional(),
        residenceno: z.string().optional(),
        address: z.string().optional(),
        state: z.string().optional(),
        hometown: z.string().optional(),
        pincode: z.string().regex(/^\d{6}$/, "Pincode must be 6 digits").optional(),
        religion: z.string().optional(),
        caste: z.string().optional(),
        nationality: z.string().optional(),
        adharno: z.string().regex(/^\d{12}$/, "Aadhar number must be 12 digits").optional(),
        lastinstitute: z.string().optional(),
        extracurricular: z.string().optional(),
        occupationofguardian: z.string().optional(),
        occupationnameofguardian: z.string().optional(),
        occupationaddressguarding: z.string().optional(),
        status: z.enum(["Registered", "Admitted", "Rejected", "Alumni"]).optional(),
        registrationFee: registrationFeeSchema.required(),
        // enrollments: z.array(enrollmentSchema).optional(),
    }),
});

// Update Student Schema
export const updateStudentSchema = z.object({
    body: z.object({
        regno: z.string().optional(),
        addno: z.string().optional(),
        class: z.string().optional(),
        section: z.string().optional(),
        medium: z.string().optional(),
        fname: z.string().min(2).optional(),
        mname: z.string().optional(),
        lname: z.string().min(2).optional(),
        dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
        dobday: z.string().optional(),
        dobmonth: z.string().optional(),
        dobyear: z.string().optional(),
        fathername: z.string().min(2).optional(),
        mothername: z.string().min(2).optional(),
        mobileno: z.string().regex(/^\d{10}$/).optional(),
        residenceno: z.string().optional(),
        address: z.string().optional(),
        state: z.string().optional(),
        hometown: z.string().optional(),
        pincode: z.string().regex(/^\d{6}$/).optional(),
        religion: z.string().optional(),
        caste: z.string().optional(),
        nationality: z.string().optional(),
        adharno: z.string().regex(/^\d{12}$/).optional(),
        lastinstitute: z.string().optional(),
        extracurricular: z.string().optional(),
        occupationofguardian: z.string().optional(),
        occupationnameofguardian: z.string().optional(),
        occupationaddressguarding: z.string().optional(),
        status: z.enum(["Registered", "Admitted", "Rejected", "Alumni"]).optional(),
        registrationFee: registrationFeeSchema.optional(),
        enrollments: z.array(enrollmentSchema).optional(),
    }),
});
