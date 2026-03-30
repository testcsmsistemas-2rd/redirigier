import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));

app.get("/config.json", (req, res) => {
  let urls = [];
  try {
    urls = JSON.parse(process.env.REDIRECT_URLS || "[]");
  } catch (err) {
    urls = [];
  }

  if (!Array.isArray(urls)) {
    urls = [];
  }

  res.json({ urls });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
