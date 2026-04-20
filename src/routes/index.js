import { Router } from "express";
import { healthRoutes } from "./health.routes.js";
import { onboardingRoutes } from "./onboarding.routes.js";
import { uploadsRoutes } from "./uploads.routes.js";
import { plansRoutes } from "./plans.routes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/onboarding", onboardingRoutes);
router.use("/uploads", uploadsRoutes);
router.use("/plans", plansRoutes);

export { router as routes };