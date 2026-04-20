import { cloudinary } from "../config/storage.js";
import { env } from "../config/env.js";

export async function uploadLogoToCloudinary(fileBuffer, originalName) {
  const base64 = fileBuffer.toString("base64");
  const dataUri = `data:image/png;base64,${base64}`;

  const result = await cloudinary.uploader.upload(dataUri, {
    folder: env.CLOUDINARY_FOLDER,
    resource_type: "image",
    public_id: `logo-${Date.now()}`,
    overwrite: false,
  });

  return {
    secure_url: result.secure_url,
    public_id: result.public_id,
    width: result.width,
    height: result.height,
    original_filename: originalName,
    bytes: result.bytes,
    format: result.format,
  };
}