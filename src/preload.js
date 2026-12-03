import menuVideo from "./assets/Mainn.mp4";
import main1 from "./assets/main1.mp4";
import main2 from "./assets/main2.mp4";
import main3 from "./assets/main3.mp4";

let menuLoader = null;
let prefetched = false;

function prefetchPageVideos() {
  if (prefetched) return;
  prefetched = true;
  [main1, main2, main3].forEach((href) => {
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "video";
    link.href = href;
    document.head.appendChild(link);
  });
}

export function preloadVideos() {
  if (menuLoader) return;

  menuLoader = document.createElement("video");
  menuLoader.preload = "auto";
  menuLoader.muted = true;
  menuLoader.src = menuVideo;
  menuLoader.load();

  const conn = navigator.connection;
  if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ""))) return;

  menuLoader.addEventListener("canplaythrough", prefetchPageVideos, { once: true });
  setTimeout(prefetchPageVideos, 10000);
}
