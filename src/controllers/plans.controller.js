import { query } from "../config/db.js";
import { ok } from "../utils/http.js";

export async function listPlansController(req, res, next) {
  try {
    const result = await query(
      `
      select *
      from public.cockpit_plans
      where is_active = true
      order by is_pilot desc, monthly_price_xof asc nulls first
      `
    );

    return ok(res, result.rows);
  } catch (error) {
    next(error);
  }
}