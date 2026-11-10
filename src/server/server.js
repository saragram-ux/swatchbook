import express from "express";
import { db } from "./db.js";

const app = express();

const port = 8000;

app.use(express.static("public"));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/api/tokens", (_req, res) => {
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

app.post("/api/tokens", (req, res) => {
  const { name, key, value, text_color, description } = req.body;

  const isHex = /^#[0-9A-Fa-f]{6}$/.test(value);
  const isInk = text_color === "black" || text_color === "white";

  if (!name || !key || !description || !isHex || !isInk) {
    res.status(400).json({
      error:
        "Fyll i alla fält. Värdet måste vara en hex-färg, till exempel #B88EFE.",
    });
    return;
  }

  try {
    const result = db
      .prepare(
        "INSERT INTO tokens (name, key, value, text_color, description) VALUES (?, ?, ?, ?, ?)",
      )
      .run(name, key, value, text_color, description);

    const token = db
      .prepare("SELECT * FROM tokens WHERE id = ?")
      .get(result.lastInsertRowid);
    res.status(201).json(token);
  } catch (error) {
    if (String(error).includes("UNIQUE")) {
      res.status(400).json({ error: `Token-nyckeln ${key} finns redan.` });
    } else {
      res.status(500).json({ error: "Något gick fel i databasen." });
    }
  }
});

app.put("/api/tokens/:id", (req, res) => {
  const { name, key, value, text_color, description } = req.body;

  const isHex = /^#[0-9A-Fa-f]{6}$/.test(value);
  const isInk = text_color === "black" || text_color === "white";

  if (!name || !key || !description || !isHex || !isInk) {
    res.status(400).json({
      error:
        "Fyll i alla fält. Värdet måste vara en hex-färg, till exempel #B88EFE.",
    });
    return;
  }
  try {
    const result = db
      .prepare(
        "UPDATE tokens SET name = ?, key = ?, value = ?, text_color = ?, description = ? WHERE id = ?",
      )
      .run(name, key, value, text_color, description, req.params.id);

    if (result.changes === 0) {
      res.status(404).json({ error: "Token finns inte." });
      return;
    }
    const token = db
      .prepare("SELECT * FROM tokens WHERE id = ?")
      .get(req.params.id);
    res.status(200).json(token);
  } catch (error) {
    if (String(error).includes("UNIQUE")) {
      res.status(400).json({ error: `Token-nyckeln ${key} finns redan.` });
    } else {
      res.status(500).json({ error: "Något gick fel i databasen." });
    }
  }
});

app.delete("/api/tokens/:id", (req, res) => {
  const result = db
    .prepare("DELETE FROM tokens WHERE id = ?")
    .run(req.params.id);

  if (result.changes === 0) {
    res.status(404).json({ error: "Token finns inte." });
    return;
  }

  res.status(204).end();
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    res.status(400).json({ error: "Ogiltig JSON i anropet." });
    return;
  }
  res.status(500).json({ error: "Något gick fel i servern." });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
