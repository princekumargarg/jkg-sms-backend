import mongoose, { Schema, Document } from "mongoose";
import { IStudent, IEnrollment, IRegistrationFee, StudentStatus, EnrollmentStatus } from "../../modules/student/student.types";


export const RegistrationFeeSchema = new Schema<IRegistrationFee>({
    amount: { type: Number, default: 500, min: [0, "Amount cannot be negative"] },
    paymentDate: { type: Date },
    transactionId: { type: String },
    receiptNo: { type: String },
});

// Enrollment Schema
export const EnrollmentSchema = new Schema<IEnrollment>({
    academicYear: { type: String, required: [true, "Academic Year is required"] },
    class: { type: String, required: [true, "Class is required"] },
    rollNo: { type: String },
    dateOfAdmission: {
        type: Date,
        required: [true, "Admission date is required"],
        default: Date.now   // auto set to current date
    }, dateOfPromotion: { type: Date },
    status: {
        type: String,
        enum: Object.values(EnrollmentStatus), // use enum from types
        default: EnrollmentStatus.Active,
    },
});

const StudentSchema = new Schema<IStudent>(
    {
        regno: { type: String, unique: true, required: [true, "Registration number is required"] },
        addno: { type: String },
        classapplyingfor: { type: String },
        medium: { type: String },
        fname: { type: String, required: [true, "First name is required"] },
        mname: { type: String },
        lname: { type: String, required: [true, "Last name is required"] },
        dob: { type: Date },
        dobday: { type: String },
        dobmonth: { type: String },
        dobyear: { type: String },
        fathername: { type: String },
        mothername: { type: String },
        qualfather: { type: String },
        qualmother: { type: String },
        incomefather: { type: String },
        incomemother: { type: String },
        mobileno: {
            type: String,
            validate: {
                validator: function (v: string) {
                    return /^\d{10}$/.test(v);
                },
                message: "Mobile number must be 10 digits",
            },
        },
        residenceno: { type: String },
        address: { type: String },
        state: { type: String },
        hometown: { type: String },
        pincode: {
            type: String,
            validate: {
                validator: function (v: string) {
                    return /^\d{6}$/.test(v);
                },
                message: "Pincode must be 6 digits",
            },
        },
        religion: { type: String },
        caste: { type: String },
        nationality: { type: String },
        adharno: {
            type: String,
            required: true,
            unique: true,
            validate: {
                validator: function (v: string) {
                    return /^\d{12}$/.test(v);
                },
                message: "Aadhar number must be 12 digits",
            },
        },
        image: { type: String },
        lastinstitute: { type: String },
        extracurricular: { type: String },
        occupationofguardian: { type: String },
        occupationnameofguardian: { type: String },
        occupationaddressguarding: { type: String },
        status: { type: String, enum: Object.values(StudentStatus), default: StudentStatus.Registered },
        registrationFee: { type: RegistrationFeeSchema, default: {} },
        enrollments: { type: [EnrollmentSchema], default: [] },
    },
    { timestamps: true }
);

export default mongoose.model<IStudent>("Student", StudentSchema);
