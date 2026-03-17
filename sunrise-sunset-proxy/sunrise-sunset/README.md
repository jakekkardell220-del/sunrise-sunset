# 🌅 Sunrise & Sunset Proxy
### Ultraviolet + Scramjet — Full Stack Proxy

---

## ⚡ Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Start server
npm start

# 3. Open in browser
# http://localhost:8080
```

---

## 🚀 Deploy to Render.com (FREE — bypasses school networks)

1. **Push this folder to GitHub**
   - Create a new repo at github.com
   - Upload all files

2. **Go to render.com** → Sign up free → "New Web Service"

3. **Connect your GitHub repo**

4. **Set these values:**
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: `Node`
   - Plan: **Free**

5. **Deploy** — Render gives you a public URL like `https://sunrise-sunset-xxxx.onrender.com`

6. **Share that URL** — it works on school networks because the school only sees HTTPS traffic to render.com

---

## 🚀 Deploy to Railway (FREE)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Deploy
railway init
railway up
```

---

## 🌊 Deploy to Netlify / Vercel?
These platforms are **serverless** and won't work for this type of proxy — you need a persistent Node.js server. Use **Render, Railway, Heroku, or a VPS**.

---

## 🔧 How Ultraviolet Works

1. When you visit `http://yourserver.com`, the page registers a **Service Worker**
2. The service worker intercepts all requests from your browser
3. Instead of going directly to e.g. `google.com`, requests go to `/uv/service/<encoded-url>`
4. The **Bare Server** (running on your Node.js server) fetches the real page server-side
5. The response is returned through the service worker to your browser
6. School firewalls only see traffic to **your server** — not the destination

```
Browser → Service Worker → Your Server (Bare) → Target Website
School sees: HTTPS to yourserver.com ✓
```

---

## 🎮 Blooket Cheats

Cheats require you to:
1. Navigate to `blooket.com` through the proxy
2. Log in to your Blooket account
3. Then use the Blooket tab in this app

The cheat scripts interact with Blooket's Firebase backend directly.

---

## 📁 File Structure

```
sunrise-sunset/
├── server.js          ← Main Node.js server
├── package.json       ← Dependencies
├── static/
│   ├── index.html     ← Frontend UI
│   ├── registerSW.js  ← Service worker registration
│   └── uv.config.js   ← Ultraviolet configuration
└── README.md
```

---

## ❓ Troubleshooting

**"Service worker failed to register"**
→ Must be served over HTTPS or localhost. Not from file://

**"Bare server not found"**
→ Make sure `npm install` completed successfully and `server.js` is running

**Blooket cheats not working**
→ Navigate to Blooket through the proxy first, then log in, then use cheats

**School still blocking it**
→ Try deploying to a different host or use a custom domain on Render
