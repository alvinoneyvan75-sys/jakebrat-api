import express from "express";
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Register font
GlobalFonts.registerFromPath(
  path.resolve(__dirname, "./assets/Arimo-Bold.ttf"),
  "CustomFont"
);

const app = express(); // ← ini yang kurang!
const PORT = process.env.PORT || 3000;

// Fungsi wrap teks biar ga overflow
function wrapText(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let currentLine = words[0];

  for (let i = 1; i < words.length; i++) {
    const word = words[i];
    const width = ctx.measureText(currentLine + " " + word).width;
    if (width < maxWidth) {
      currentLine += " " + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }
  lines.push(currentLine);
  return lines;
}

app.get("/maker/