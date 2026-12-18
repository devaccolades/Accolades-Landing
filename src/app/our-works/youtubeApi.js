let pending;

export function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (pending) return pending;
  pending = new Promise((resolve, reject) => {
    let script = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    const previous = window.onYouTubeIframeAPIReady;
    let timeout;
    const cleanup = () => {
      clearTimeout(timeout);
      script?.removeEventListener("error", fail);
      if (window.onYouTubeIframeAPIReady === ready) window.onYouTubeIframeAPIReady = previous;
    };
    function ready() {
      cleanup();
      resolve(window.YT);
      if (typeof previous === "function") previous();
    }
    function fail() {
      cleanup();
      reject(new Error("YouTube player could not load"));
    }
    window.onYouTubeIframeAPIReady = ready;
    if (!script) {
      script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.addEventListener("error", fail, { once: true });
      document.head.appendChild(script);
    } else script.addEventListener("error", fail, { once: true });
    timeout = setTimeout(fail, 15000);
  }).catch((error) => {
    pending = undefined;
    throw error;
  });
  return pending;
}
