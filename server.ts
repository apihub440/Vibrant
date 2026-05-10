import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Proxy Route to handle CORS for content
  app.get("/api/proxy", async (req, res) => {
    const { course_id, parent_id } = req.query;
    
    if (!course_id) {
      return res.status(400).json({ error: "course_id is required" });
    }

    let targetUrl = `https://apiserver-tau.vercel.app/api/vibrant/content?course_id=${course_id}`;
    if (parent_id) {
      targetUrl += `&parent_id=${parent_id}`;
    }

    try {
      const response = await fetch(targetUrl);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Proxy error:", error);
      res.status(500).json({ error: "Failed to fetch from external API" });
    }
  });

  // Proxy Route for Video Details
  app.get("/api/video-details", async (req, res) => {
    const { video_id, course_id } = req.query;
    if (!video_id || !course_id) {
      return res.status(400).json({ error: "video_id and course_id are required" });
    }

    const targetUrl = `https://apiserver-tau.vercel.app/api/vibrant/video-details?video_id=${video_id}&course_id=${course_id}`;
    try {
      const response = await fetch(targetUrl);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Video details proxy error:", error);
      res.status(500).json({ error: "Failed to fetch video details" });
    }
  });

  // Proxy Route for Video Data (New API)
  app.get("/api/video-data", async (req, res) => {
    const { video_id, course_id } = req.query;
    if (!video_id || !course_id) {
      return res.status(400).json({ error: "video_id and course_id are required" });
    }

    const targetUrl = `https://pdablu-yourl.wasmer.app/?action=video&video_id=${video_id}&course_id=${course_id}`;
    try {
      const response = await fetch(targetUrl);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Video data proxy error:", error);
      res.status(500).json({ error: "Failed to fetch video data" });
    }
  });

  // Proxy Route for PDF files to bypass CORS
  app.get("/api/pdf-proxy", async (req, res) => {
    const { url } = req.query;
    if (!url) {
      return res.status(400).send("URL is required");
    }

    try {
      const response = await fetch(url as string);
      const contentType = response.headers.get("content-type");
      
      // Set headers
      if (contentType) res.setHeader("Content-Type", contentType);
      res.setHeader("Cache-Control", "public, max-age=3600");

      const arrayBuffer = await response.arrayBuffer();
      res.send(Buffer.from(arrayBuffer));
    } catch (error) {
      console.error("PDF proxy error:", error);
      res.status(500).send("Failed to proxy document");
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
