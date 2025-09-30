import express from "express";
import qr from "qr-image";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.urlencoded({ extended: true })); // To read form data

// Serve HTML page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Handle form submission
app.post("/generate", (req, res) => {
  const url = req.body.username; // from input name="username"
  const qr_svg = qr.image(url, { type: "png" });
  res.type("png");
  qr_svg.pipe(res); // Send QR image directly to browser
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
