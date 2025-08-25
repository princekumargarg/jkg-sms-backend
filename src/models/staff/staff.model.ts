// src/models/staff.model.ts
import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";

export interface IStaff extends Document {
    staffId: string;
    domain: "Academic" | "Admin" | "Finance" | "Non-Teaching"; // enum
    firstname: string;
    lastname: string;
    password: string;
    securityquestion?: string;
    securityanswer?: string;
    designation: string; // free text or could be another enum
    salary?: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
    phoneNo?: string;
    email: string;
    status: boolean;
    comparePassword(candidatePassword: string): Promise<boolean>;
}

const StaffSchema: Schema<IStaff> = new Schema(
    {
        staffId: { type: String, required: true, unique: true },
        domain: {
            type: String,
            enum: ["Academic", "Admin", "Finance", "Non-Teaching"],
            required: true,
        },
        firstname: { type: String, required: true },
        lastname: { type: String, required: true },
        password: { type: String, required: true },
        securityquestion: { type: String },
        securityanswer: { type: String },
        designation: { type: String, required: true },
        salary: { type: String },
        address: { type: String },
        city: { type: String },
        state: { type: String },
        pincode: { type: String },
        phoneNo: { type: String },
        email: { type: String, required: true, unique: true, lowercase: true },
        status: { type: Boolean, default: true },
    },
    { timestamps: true }
);

// hash password before save
StaffSchema.pre("save", async function (next) {
    const staff = this as IStaff;
    if (!staff.isModified("password")) return next();

    try {
        const salt = await bcrypt.genSalt(10);
        staff.password = await bcrypt.hash(staff.password, salt);
        next();
    } catch (err) {
        next(err as any);
    }
});

// method to compare passwords
StaffSchema.methods.comparePassword = async function (
    candidatePassword: string
): Promise<boolean> {
    return bcrypt.compare(candidatePassword, this.password);
};

const Staff = mongoose.model<IStaff>("Staff", StaffSchema);
export default Staff;
