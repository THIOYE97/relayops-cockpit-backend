import { query } from "../config/db.js";

export async function createOnboarding(payload) {
  const result = await query(
    `
    insert into public.organizations_onboarding (
      company_name,
      owner_name,
      email,
      phone,
      whatsapp,
      country_code,
      sector,
      activity_summary,
      agents_count,
      zones_count,
      points_count,
      has_supervisors,
      network_mode,
      workspace_name,
      workspace_slug,
      admin_full_name,
      admin_email,
      admin_phone,
      preferred_currency,
      preferred_language,
      needs_json,
      setup_json,
      metadata_json,
      logo_url,
      logo_path,
      logo_public_id,
      status,
      submitted_at
    )
    values (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,
      $21::jsonb,$22::jsonb,$23::jsonb,$24,$25,$26,'submitted',now()
    )
    returning *
    `,
    [
      payload.company_name,
      payload.owner_name,
      payload.email,
      payload.phone || null,
      payload.whatsapp || null,
      payload.country_code || null,
      payload.sector,
      payload.activity_summary || null,
      payload.agents_count,
      payload.zones_count,
      payload.points_count,
      payload.has_supervisors,
      payload.network_mode,
      payload.workspace_name || null,
      payload.workspace_slug || null,
      payload.admin_full_name || null,
      payload.admin_email || null,
      payload.admin_phone || null,
      payload.preferred_currency,
      payload.preferred_language,
      JSON.stringify(payload.needs_json || {}),
      JSON.stringify(payload.setup_json || {}),
      JSON.stringify(payload.metadata_json || {}),
      payload.logo_url || null,
      payload.logo_path || null,
      payload.logo_public_id || null,
    ]
  );

  return result.rows[0];
}

export async function insertOnboardingZones(onboardingId, zones = []) {
  if (!zones.length) return;

  for (let i = 0; i < zones.length; i += 1) {
    const zone = zones[i];
    await query(
      `
      insert into public.organization_onboarding_zones (
        onboarding_id,
        zone_name,
        position
      )
      values ($1, $2, $3)
      `,
      [onboardingId, zone.zone_name, zone.position ?? i]
    );
  }
}

export async function insertOnboardingEvent(onboardingId, eventType, payload = {}) {
  await query(
    `
    insert into public.organization_onboarding_events (
      onboarding_id,
      event_type,
      payload_json
    )
    values ($1, $2, $3::jsonb)
    `,
    [onboardingId, eventType, JSON.stringify(payload)]
  );
}

export async function getOnboardingById(id) {
  const result = await query(
    `
    select *
    from public.organizations_onboarding
    where id = $1
    limit 1
    `,
    [id]
  );

  return result.rows[0] || null;
}

export async function chooseDecision(onboardingId, decision) {
  const nextStatus = decision === "pilot" ? "pilot_selected" : "plan_selected";

  const result = await query(
    `
    update public.organizations_onboarding
    set
      decision = $2,
      status = $3,
      updated_at = now()
    where id = $1
    returning *
    `,
    [onboardingId, decision, nextStatus]
  );

  return result.rows[0] || null;
}