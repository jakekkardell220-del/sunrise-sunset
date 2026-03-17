import express from "express";
import { createServer } from "http";
import { createBareServer } from "@tomphttp/bare-server-node";
import { uvPath } from "@titaniumnetwork-group/ultraviolet";
import { scramjetPath } from "@mercuryworkshop/scramjet";
import { fileURLToPath } from "url";
import { join, dirname } from "path";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

const app        = express();
const bareServer = createBareServer("/bare/");
const PORT       = process.env.PORT || 8080;

// ── Middleware ──────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Security headers that help bypass some network filters
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy",        "no-referrer");
  res.setHeader("X-Frame-Options",        "SAMEORIGIN");
  next();
});

// ── Static assets ───────────────────────────────────────────
// Serve Ultraviolet service worker + config from /uv/
app.use("/uv/",       express.static(uvPath));
// Serve Scramjet service worker from /scramjet/
app.use("/scramjet/", express.static(scramjetPath));
// Serve our frontend
app.use(express.static(join(__dirname, "static")));

// ── Bare server (handles actual proxy requests) ─────────────
const httpServer = createServer();

httpServer.on("request", (req, res) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeRequest(req, res);
  } else {
    app(req, res);
  }
});

httpServer.on("upgrade", (req, socket, head) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeUpgrade(req, socket, head);
  } else {
    socket.destroy();
  }
});

httpServer.listen(PORT, () => {
  console.log(`\n🌅 Sunrise & Sunset Proxy running on port ${PORT}`);
  console.log(`   ➜  http://localhost:${PORT}\n`);
});
