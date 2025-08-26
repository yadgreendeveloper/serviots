import { Router } from "express";
import { authenticate, authorize } from "../middleware/auth.js";
import {
  listUsers,
  updateUserRole,
  listEmployees,
} from "../controllers/userController.js";

const router = Router();

router.use(authenticate);
router.get("/", authorize("admin"), listUsers);
router.get("/employees", authorize("admin", "manager"), listEmployees);
router.patch("/:id/role", authorize("admin"), updateUserRole);

export default router;
