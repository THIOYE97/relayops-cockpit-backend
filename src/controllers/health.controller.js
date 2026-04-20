import { ok } from "../utils/http.js";

export function healthController(req, res) {
  return ok(res, {
    ok: true,
    service: "relayops-cockpit-api",
    timestamp: new Date().toISOString(),
  });
}