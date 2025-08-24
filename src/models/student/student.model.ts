import mongoose, { Schema, Document } from "mongoose";

export interface IRegistrationFee {
    amount: number;
    paymentDate?: Date;
    transactionId?: string;
    receiptNo?: string;
}

export interface IEnrollment {
    academicYear: string;
    class: string;
    rollNo?: string;
    dateOfAdmission: Date;
    dateOfPromotion?: Date;
    status: "Active" | "Promoted" | "Passed" | "Left";
}

export interface IStudent extends Document {
    regno: string;
    addno?: string;
    classapplyingfor?: string;
    medium?: string;
    fname: string;
    mname?: string;
    lname: string;
    dob?: Date;
    dobday?: string;
    dobmonth?: string;
    dobyear?: string;
    fathername?: string;
    mothername?: string;
    qualfather?: string;
    qualmother?: string;
    incomefather?: string;
    incomemother?: string;
    mobileno?: string;
    residenceno?: string;
    address?: string;
    state?: string;
    hometown?: string;
    pincode?: string;
    religion?: string;
    caste?: string;
    nationality?: string;
    adharno?: string;
    image?: string;
    lastinstitute?: string;
    extracurricular?: string;
    occupationofguardian?: string;
    occupationnameofguardian?: string;
    occupationaddressguarding?: string;
    status: "Registered" | "Admitted" | "Rejected" | "Alumni";
    registrationFee: IRegistrationFee;
    enrollments: IEnrollment[];
}

const RegistrationFeeSchema = new Schema<IRegistrationFee>({
    amount: { type: Number, default: 500 },
    paymentDate: { type: Date },
    transactionId: { type: String },
    receiptNo: { type: String },
});

const EnrollmentSchema = new Schema<IEnrollment>({
    academicYear: { type: String, required: true },
    class: { type: String, required: true },
    rollNo: { type: String },
    dateOfAdmission: { type: Date, required: true },
    dateOfPromotion: { type: Date },
    status: {
        type: String,
        enum: ["Active", "Promoted", "Passed", "Left"],
        default: "Active",
    },
});

const StudentSchema = new Schema<IStudent>(
    {
        regno: { type: String, unique: true, required: true },
        addno: { type: String },
        classapplyingfor: { type: String },
        medium: { type: String },
        fname: { type: String, required: true },
        mname: { type: String },
        lname: { type: String, required: true },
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
        mobileno: { type: String },
        residenceno: { type: String },
        address: { type: String },
        state: { type: String },
        hometown: { type: String },
        pincode: { type: String },
        religion: { type: String },
        caste: { type: String },
        nationality: { type: String },
        adharno: { type: String },
        image: { type: String },
        lastinstitute: { type: String },
        extracurricular: { type: String },
        occupationofguardian: { type: String },
        occupationnameofguardian: { type: String },
        occupationaddressguarding: { type: String },
        status: {
            type: String,
            enum: ["Registered", "Admitted", "Rejected", "Alumni"],
            default: "Registered",
        },
        registrationFee: { type: RegistrationFeeSchema, default: {} },
        enrollments: { type: [EnrollmentSchema], default: [] },
    },
    { timestamps: true }
);

export default mongoose.model<IStudent>("Student", StudentSchema);
