import express from "express";
import qr from "qr-image";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Generate QR when form is submitted
app.post("/generate", (req, res) => {
  const url = req.body.username; // input field name="username"
  const qr_svg = qr.image(url, { type: "png" });
  res.type("png");
  qr_svg.pipe(res); // send QR directly to browser
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
