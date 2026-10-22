import express from "express";
import { db } from "./db.js";

const app = express();

const port = 8000;

app.use(express.static("public"));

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

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
