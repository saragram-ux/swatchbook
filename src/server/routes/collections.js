import express from "express";
import { db } from "../db.js";

const router = express.Router();

router.get("/", (req, res) => {
  const collections = db
    .prepare("SELECT id, name FROM collections ORDER BY name")
    .all();

  res.json(collections);
});

export default router;
