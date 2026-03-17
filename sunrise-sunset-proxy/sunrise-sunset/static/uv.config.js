// Ultraviolet configuration
// This file is served at /uv/uv.config.js and read by the service worker

self.__uv$config = {
  prefix:  "/uv/service/",
  bare:    "/bare/",
  encodeUrl: Ultraviolet.codec.xor.encode,
  decodeUrl: Ultraviolet.codec.xor.decode,
  handler: "/uv/uv.handler.js",
  bundle:  "/uv/uv.bundle.js",
  config:  "/uv/uv.config.js",
  sw:      "/uv/uv.sw.js",
};
