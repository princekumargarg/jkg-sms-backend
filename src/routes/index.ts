import { Router } from "express";

// Import module routers
import studentRoutes from "../modules/student/student.routes";
// import staffRoutes from "../modules/staff/staff.routes";
// import feeRoutes from "../modules/fee/fee.routes";
// ... add other modules

const router = Router();

router.use("/student", studentRoutes);
// router.use("/staff", staffRoutes);
// router.use("/fees", feeRoutes);
// ... add other modules

export default router;
