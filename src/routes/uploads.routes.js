import { Router } from "express";
import multer from "multer";
import { uploadLogoController } from "../controllers/uploads.controller.js";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

router.post("/logo", upload.single("file"), uploadLogoController);

export { router as uploadsRoutes };