import { onboardingSchema, decisionSchema } from "../validators/onboarding.schema.js";
import { ok } from "../utils/http.js";
import {
  submitOnboarding,
  getOnboardingDetails,
  selectDecision,
} from "../services/onboarding.service.js";

export async function submitOnboardingController(req, res, next) {
  try {
    const payload = onboardingSchema.parse(req.body);
    const result = await submitOnboarding(payload);
    return ok(res, result, 201);
  } catch (error) {
    next(error);
  }
}

export async function getOnboardingController(req, res, next) {
  try {
    const result = await getOnboardingDetails(req.params.id);
    return ok(res, result);
  } catch (error) {
    next(error);
  }
}

export async function chooseDecisionController(req, res, next) {
  try {
    const payload = decisionSchema.parse(req.body);
    const result = await selectDecision(req.params.id, payload.decision);
    return ok(res, result);
  } catch (error) {
    next(error);
  }
}