import dotenv from "dotenv";

dotenv.config();

function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export const env = {
  PORT: Number(process.env.PORT || 5000),
  NODE_ENV: process.env.NODE_ENV || "development",

  DATABASE_URL: required("DATABASE_URL"),

  APP_BASE_URL: process.env.APP_BASE_URL || "http://localhost:5000",
  COCKPIT_WEB_URL: process.env.COCKPIT_WEB_URL || "http://localhost:5173",

  INTERNAL_NOTIFY_EMAIL: required("INTERNAL_NOTIFY_EMAIL"),
  FROM_EMAIL: required("FROM_EMAIL"),
  FROM_NAME: process.env.FROM_NAME || "RelayOps",

  BREVO_SMTP_HOST: required("BREVO_SMTP_HOST"),
  BREVO_SMTP_PORT: Number(process.env.BREVO_SMTP_PORT || 587),
  BREVO_SMTP_USER: required("BREVO_SMTP_USER"),
  BREVO_SMTP_PASS: required("BREVO_SMTP_PASS"),

  CLOUDINARY_CLOUD_NAME: required("CLOUDINARY_CLOUD_NAME"),
  CLOUDINARY_API_KEY: required("CLOUDINARY_API_KEY"),
  CLOUDINARY_API_SECRET: required("CLOUDINARY_API_SECRET"),
  CLOUDINARY_FOLDER: process.env.CLOUDINARY_FOLDER || "relayops/cockpit",
};