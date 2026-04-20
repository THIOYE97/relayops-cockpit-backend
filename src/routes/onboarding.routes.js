import { Router } from "express";
import {
  submitOnboardingController,
  getOnboardingController,
  chooseDecisionController,
} from "../controllers/onboarding.controller.js";

const router = Router();

router.post("/submit", submitOnboardingController);
router.get("/:id", getOnboardingController);
router.post("/:id/decision", chooseDecisionController);

export { router as onboardingRoutes };