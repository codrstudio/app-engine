import { useCallback, useEffect, useState } from "react";

interface PWAUpdateState {
  needsUpdate: boolean;
  update: () => void;
}

export function usePWAUpdate(): PWAUpdateState {
  const [registration, setRegistration] =
    useState<ServiceWorkerRegistration | null>(null);
  const [needsUpdate, setNeedsUpdate] = useState(false);

  useEffect(() => {
    async function checkSW() {
      // vite-plugin-pwa registers via virtual:pwa-register
      // We listen for the controllerchange to detect updates
      if (!("serviceWorker" in navigator)) return;

      const reg = await navigator.serviceWorker.getRegistration();
      if (!reg) return;
      setRegistration(reg);

      reg.addEventListener("updatefound", () => {
        const newSW = reg.installing;
        if (!newSW) return;
        newSW.addEventListener("statechange", () => {
          if (newSW.state === "installed" && navigator.serviceWorker.controller) {
            setNeedsUpdate(true);
          }
        });
      });
    }
    checkSW();
  }, []);

  const update = useCallback(() => {
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: "SKIP_WAITING" });
      window.location.reload();
    }
  }, [registration]);

  return { needsUpdate, update };
}
