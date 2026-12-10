"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") return;

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Installation impossible (navigation privée, etc.) — l'app reste
      // fonctionnelle sans mode hors-ligne.
    });
  }, []);

  return null;
}
