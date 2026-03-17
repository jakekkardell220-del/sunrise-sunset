// registerSW.js — registers both Ultraviolet and Scramjet service workers

(async function registerServiceWorkers() {
  if (!("serviceWorker" in navigator)) {
    console.warn("[SW] Service workers not supported in this browser.");
    return;
  }

  try {
    // Register Ultraviolet SW
    const uvReg = await navigator.serviceWorker.register("/uv/uv.sw.js", {
      scope: "/uv/service/",
      updateViaCache: "none",
    });
    console.log("[UV] Service worker registered:", uvReg.scope);

    // Register Scramjet SW
    const sjReg = await navigator.serviceWorker.register("/scramjet/scramjet.sw.js", {
      scope: "/scramjet/service/",
      updateViaCache: "none",
    });
    console.log("[SJ] Service worker registered:", sjReg.scope);

  } catch (err) {
    console.error("[SW] Registration failed:", err);
  }
})();

// Navigate through the active proxy engine
window.proxyNavigate = function(url, engine = "uv") {
  if (!url) return;

  // Normalise URL
  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }

  if (engine === "uv") {
    const encoded = __uv$config.encodeUrl(url);
    location.href  = __uv$config.prefix + encoded;
  } else {
    // Scramjet uses plain base64 encoding
    const encoded = btoa(url);
    location.href  = "/scramjet/service/" + encoded;
  }
};
