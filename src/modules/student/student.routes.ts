import { Router } from "express";
import * as StudentController from "./student.controller";
import authMiddleware from "../../middleware/authMiddleware";
import { roleMiddleware } from "../../middleware/roleMiddleware";
import validateResource from "../../middleware/validateResource";
import { createStudentSchema, updateStudentSchema } from "./student.validation";

const router = Router();

/**
 * Only SUPERADMIN and STAFF can create new students
 */
router.post(
    "/register",
    // authMiddleware,
    // roleMiddleware(["SUPERADMIN", "STAFF"]),
    validateResource(createStudentSchema),
    StudentController.createStudent
);


/**
 * STUDENTS can view their own data,
 * STAFF and SUPERADMIN can view any student
 */
router.get(
    "/:addno",
    authMiddleware,
    roleMiddleware(["SUPERADMIN", "STAFF", "STUDENT"]),
    StudentController.getStudentByAddno
);

/**
 * Only SUPERADMIN and STAFF can update student info
 */
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware(["SUPERADMIN", "STAFF"]),
    validateResource(updateStudentSchema),
    StudentController.updateStudent
);

/**
 * Only SUPERADMIN can delete a student
 */
router.delete(
    "/:addno",
    authMiddleware,
    roleMiddleware(["SUPERADMIN"]),
    StudentController.deleteStudent
);

router.post(
    "/enroll/:regno",
    // authMiddleware,
    // roleMiddleware(["SUPERADMIN", "STAFF"]),
    StudentController.addEnrollment
);



export default router;
