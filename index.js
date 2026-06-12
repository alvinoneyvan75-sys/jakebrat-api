import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Register font — WAJIB di production
GlobalFonts.registerFromPath(
  path.resolve(__dirname, "./assets/font.ttf"),
  "CustomFont"
);

app.get("/maker/jakebrat", async (req, res) => {
  try {
    const text = req.query.text || "halo";

    // Fix path asset
    const image = await loadImage(
      path.resolve(__dirname, "./assets/jakebrat.png")
    );

    const canvas = createCanvas(image.width, image.height);
    const ctx = canvas.getContext("2d");

    ctx.drawImage(image, 0, 0);

    ctx.fillStyle = "#000";
    ctx.font = "bold 60px Arimo-Bold.ttf"; // ← pakai nama font yang diregister
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const lines = wrapText(ctx, text, image.width - 100);

    const startY = image.height / 2 - ((lines.length - 1) * 70) / 2;

    lines.forEach((line, i) => {
      ctx.fillText(line, image.width / 2, startY + i * 70);
    });

    const buffer = await canvas.encode("png");

    res.setHeader("Content-Type", "image/png");
    res.send(buffer);

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});