import multer from "multer";
import { randomUUID } from "node:crypto";
import path from "node:path";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp");
  },
  filename: function (req, file, cb) {
    const extension = path
      .extname(file.originalname || "")
      .replace(/[^a-zA-Z0-9.]/g, "")
      .slice(0, 10);

    cb(null, `${randomUUID()}${extension}`);
  }
});

export const upload = multer({ 
    storage, 
});