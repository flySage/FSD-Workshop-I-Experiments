import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDirectory = path.join(__dirname, "public");

function sendHtmlFile(filename, res) {
  const filePath = path.join(publicDirectory, filename);
  fs.readFile(filePath, "utf8", (error, html) => {
    if (error) {
      console.error(`Unable to read ${filename}:`, error.message);
      return res.status(500).type("text").send("Unable to load the requested page.");
    }
    return res.status(200).type("html").send(html);
  });
}

app.get("/", (req, res) => sendHtmlFile("index.html", res));
app.get("/about", (req, res) => sendHtmlFile("about.html", res));
app.get("/contact", (req, res) => sendHtmlFile("contact.html", res));
app.use((req, res) => res.status(404).type("text").send("Page not found"));

app.listen(PORT, () => console.log(`Express HTML server running at http://localhost:${PORT}`));
