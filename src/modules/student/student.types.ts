// Enums
export enum EnrollmentStatus {
    Active = "Active",
    Promoted = "Promoted",
    Passed = "Passed",
    Left = "Left",
}

export enum StudentStatus {
    Registered = "Registered",
    Admitted = "Admitted",
    Rejected = "Rejected",
    Alumni = "Alumni",
}

// Interfaces
export interface IRegistrationFee {
    amount: number;
    paymentDate?: Date;
    transactionId?: string;
    receiptNo?: string;
}

export interface IEnrollment {
    academicYear: string;
    class: string;
    section?: string;
    rollNo?: string;
    dateOfAdmission: Date;
    dateOfPromotion?: Date;
    status: EnrollmentStatus;
}

export interface IStudent {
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
    status: StudentStatus;
    registrationFee: IRegistrationFee;
    enrollments: IEnrollment[];
}
