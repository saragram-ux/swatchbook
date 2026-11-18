import express from "express";
import { db } from "../db.js";

const router = express.Router();

router.get("/", (_req, res) => {
  const tokens = db
    .prepare(
      `SELECT tokens.*, collections.name AS collection
       FROM tokens
       LEFT JOIN collections ON collections.id = tokens.collection_id
       ORDER BY tokens.id`,
    )
    .all();

  res.json(tokens);
});

function validateToken(body) {
  const { name, key, value, text_color, description, collection_id } = body;

  const isHex = /^#[0-9A-Fa-f]{6}$/.test(value);
  const isInk = text_color === "black" || text_color === "white";

  if (!name) return "Fyll i namn.";
  if (!isHex) return "Värdet måste vara en hex-färg, till exempel #B88EFE.";
  if (!key) return "Fyll i token-nyckel.";

  const collection = db
    .prepare("SELECT id FROM collections WHERE id = ?")
    .get(Number(collection_id));

  if (!collection) return "Välj en samling.";
  if (!isInk) return "Välj svart eller vit text.";
  if (!description) return "Fyll i beskrivning.";

  return null;
}

function sendDbError(res, error, key) {
  if (String(error).includes("UNIQUE")) {
    res.status(400).json({ error: `Token-nyckeln ${key} finns redan.` });
  } else {
    res.status(500).json({ error: "Något gick fel i databasen." });
  }
}

router.post("/", (req, res) => {
  const { name, key, value, text_color, description, collection_id } = req.body;

  const error = validateToken(req.body);
  if (error) {
    res.status(400).json({ error });
    return;
  }

  try {
    const result = db
      .prepare(
        "INSERT INTO tokens (name, key, value, text_color, description, collection_id) VALUES (?, ?, ?, ?, ?, ?)",
      )
      .run(name, key, value, text_color, description, Number(collection_id));

    const token = db
      .prepare("SELECT * FROM tokens WHERE id = ?")
      .get(result.lastInsertRowid);
    res.status(201).json(token);
  } catch (error) {
    sendDbError(res, error, key);
  }
});

router.put("/:id", (req, res) => {
  const { name, key, value, text_color, description, collection_id } = req.body;

  const error = validateToken(req.body);
  if (error) {
    res.status(400).json({ error });
    return;
  }

  try {
    const result = db
      .prepare(
        "UPDATE tokens SET name = ?, key = ?, value = ?, text_color = ?, description = ?, collection_id = ? WHERE id = ?",
      )
      .run(
        name,
        key,
        value,
        text_color,
        description,
        Number(collection_id),
        req.params.id,
      );

    if (result.changes === 0) {
      res.status(404).json({ error: "Token finns inte." });
      return;
    }
    const token = db
      .prepare("SELECT * FROM tokens WHERE id = ?")
      .get(req.params.id);
    res.status(200).json(token);
  } catch (error) {
    sendDbError(res, error, key);
  }
});

router.delete("/:id", (req, res) => {
  const result = db
    .prepare("DELETE FROM tokens WHERE id = ?")
    .run(req.params.id);

  if (result.changes === 0) {
    res.status(404).json({ error: "Token finns inte." });
    return;
  }

  res.status(204).end();
});

export default router;
