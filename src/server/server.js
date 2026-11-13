import express from "express";
import tokenRoutes from "./routes/tokens.js";
import collectionRoutes from "./routes/collections.js";

const app = express();

const port = process.env.PORT || 8000;

app.use(express.static("public"));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.use("/api/tokens", tokenRoutes);
app.use("/api/collections", collectionRoutes);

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
