import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";

export const db = new DatabaseSync("db/swatchbook.db");

db.exec("PRAGMA foreign_keys = ON;");
db.exec(readFileSync("db/schema.sql", "utf8"));

const row = db.prepare("SELECT COUNT(*) AS count FROM tokens").get() as {
  count: number;
};

if (row.count === 0) {
  db.exec(readFileSync("db/seed.sql", "utf8"));
}
