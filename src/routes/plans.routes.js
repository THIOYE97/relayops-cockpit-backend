import { Router } from "express";
import { listPlansController } from "../controllers/plans.controller.js";

const router = Router();

router.get("/", listPlansController);

export { router as plansRoutes };