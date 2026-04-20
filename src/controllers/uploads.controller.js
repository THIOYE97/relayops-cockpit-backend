import { ok, fail } from "../utils/http.js";
import { uploadLogoToCloudinary } from "../services/upload.service.js";

export async function uploadLogoController(req, res, next) {
  try {
    if (!req.file) {
      fail("Aucun fichier reçu", 400);
    }

    const uploaded = await uploadLogoToCloudinary(req.file.buffer, req.file.originalname);

    return ok(res, {
      logo_url: uploaded.secure_url,
      logo_public_id: uploaded.public_id,
      width: uploaded.width,
      height: uploaded.height,
      original_filename: uploaded.original_filename,
      bytes: uploaded.bytes,
      format: uploaded.format,
    });
  } catch (error) {
    next(error);
  }
}