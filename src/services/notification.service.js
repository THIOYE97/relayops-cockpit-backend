import { mailer, mailDefaults } from "../config/mail.js";
import { env } from "../config/env.js";
import { query } from "../config/db.js";
import { renderMjmlTemplate } from "../utils/renderMjmlTemplate.js";

function buildInternalSubject(onboarding) {
  return `[Nouveau lead RelayOps] ${onboarding.company_name} — ${onboarding.sector} — ${onboarding.agents_count} agents`;
}

function buildInternalHtml(onboarding) {
  return `
    <h2>Nouveau lead RelayOps</h2>
    <p><strong>Entreprise :</strong> ${onboarding.company_name}</p>
    <p><strong>Responsable :</strong> ${onboarding.owner_name}</p>
    <p><strong>Email :</strong> ${onboarding.email}</p>
    <p><strong>Téléphone :</strong> ${onboarding.phone || "-"}</p>
    <p><strong>WhatsApp :</strong> ${onboarding.whatsapp || "-"}</p>
    <p><strong>Secteur :</strong> ${onboarding.sector}</p>
    <p><strong>Agents :</strong> ${onboarding.agents_count}</p>
    <p><strong>Zones :</strong> ${onboarding.zones_count}</p>
    <p><strong>Points :</strong> ${onboarding.points_count}</p>
    <p><strong>Résumé :</strong> ${onboarding.activity_summary || "-"}</p>
    <p><strong>ID onboarding :</strong> ${onboarding.id}</p>
  `;
}

function buildWelcomeSubject() {
  return "Bienvenue chez RelayOps";
}

async function insertEmailLog({
  onboardingId,
  emailType,
  recipient,
  subject,
  status,
  errorMessage = null,
}) {
  try {
    await query(
      `
      insert into public.organization_email_logs (
        onboarding_id,
        email_type,
        provider,
        recipient,
        subject,
        status,
        error_message,
        sent_at
      )
      values ($1, $2, 'brevo_smtp', $3, $4, $5, $6, case when $5 = 'sent' then now() else null end)
      `,
      [onboardingId, emailType, recipient, subject, status, errorMessage]
    );
  } catch (error) {
    console.error("insertEmailLog failed:", error.message);
  }
}

export async function sendInternalNewOnboardingEmail(onboarding) {
  const subject = buildInternalSubject(onboarding);

  try {
    await mailer.sendMail({
      ...mailDefaults,
      to: env.INTERNAL_NOTIFY_EMAIL,
      subject,
      html: buildInternalHtml(onboarding),
      text: `Nouveau lead RelayOps: ${onboarding.company_name}`,
    });

    await insertEmailLog({
      onboardingId: onboarding.id,
      emailType: "internal_new_onboarding",
      recipient: env.INTERNAL_NOTIFY_EMAIL,
      subject,
      status: "sent",
    });
  } catch (error) {
    await insertEmailLog({
      onboardingId: onboarding.id,
      emailType: "internal_new_onboarding",
      recipient: env.INTERNAL_NOTIFY_EMAIL,
      subject,
      status: "failed",
      errorMessage: error.message,
    });
    throw error;
  }
}

export async function sendClientWelcomeEmail(onboarding) {
  const subject = buildWelcomeSubject();

  const html = await renderMjmlTemplate(
  "src/templates/email/client/welcome.mjml",
  {
    brand_logo_url: `${env.COCKPIT_WEB_URL}/assets/relayops-logo-email.png`,
    client_logo_url: onboarding.logo_url || "",
    cockpit_url: `${env.COCKPIT_WEB_URL}/cockpit/decision`,
    owner_name: onboarding.owner_name || "",
    company_name: onboarding.company_name || "",
    email: onboarding.email || "",
    sector: onboarding.sector || "",
    agents_count: onboarding.agents_count ?? 0,
    zones_count: onboarding.zones_count ?? 0,
    workspace_name: onboarding.workspace_name || "À définir",
  }
);

  try {
    await mailer.sendMail({
      ...mailDefaults,
      to: onboarding.email,
      subject,
      html,
      text: `Bonjour ${onboarding.owner_name}, nous avons bien reçu la configuration de ${onboarding.company_name}.`,
    });

    await insertEmailLog({
      onboardingId: onboarding.id,
      emailType: "client_welcome",
      recipient: onboarding.email,
      subject,
      status: "sent",
    });
  } catch (error) {
    await insertEmailLog({
      onboardingId: onboarding.id,
      emailType: "client_welcome",
      recipient: onboarding.email,
      subject,
      status: "failed",
      errorMessage: error.message,
    });
    throw error;
  }
}
