import { fail } from "../utils/http.js";
import { slugify } from "../utils/slugify.js";
import {
  createOnboarding,
  insertOnboardingZones,
  insertOnboardingEvent,
  getOnboardingById,
  chooseDecision,
} from "../repositories/onboarding.repository.js";
import {
  sendInternalNewOnboardingEmail,
  sendClientWelcomeEmail,
} from "./notification.service.js";

export async function submitOnboarding(payload) {
  const workspaceSlug =
    payload.workspace_slug ||
    slugify(payload.workspace_name || payload.company_name);

  const onboarding = await createOnboarding({
    ...payload,
    workspace_slug: workspaceSlug,
  });

  if (payload.zones?.length) {
    await insertOnboardingZones(onboarding.id, payload.zones);
  }

  await insertOnboardingEvent(onboarding.id, "submitted", {
    company_name: onboarding.company_name,
    email: onboarding.email,
    agents_count: onboarding.agents_count,
    sector: onboarding.sector,
  });

  await sendInternalNewOnboardingEmail(onboarding);
  await sendClientWelcomeEmail(onboarding);

  return onboarding;
}

export async function getOnboardingDetails(id) {
  const onboarding = await getOnboardingById(id);
  if (!onboarding) fail("Onboarding introuvable", 404);
  return onboarding;
}

export async function selectDecision(id, decision) {
  const onboarding = await getOnboardingById(id);
  if (!onboarding) fail("Onboarding introuvable", 404);

  const updated = await chooseDecision(id, decision);

  await insertOnboardingEvent(id, "decision_selected", {
    decision,
  });

  return updated;
}