"use client";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    async function collectAndSend() {
      try {
        const nav = navigator;
        const screen = window.screen;
        const clientInfo = {
          userAgent: nav.userAgent,
          platform: nav.platform,
          language: nav.language,
          languages: nav.languages,
          vendor: nav.vendor,
          cookieEnabled: nav.cookieEnabled,
          online: nav.onLine,
          screen: {
            width: screen.width,
            height: screen.height,
            colorDepth: screen.colorDepth,
          },
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          url: window.location.href,
        };

        await fetch("/api/collect", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(clientInfo),
        });
        console.log("Infos utilisateur envoyées ✅");
      } catch (e) {
        console.error("Erreur collecte:", e);
      }
    }

    collectAndSend();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center">
      <h1 className="text-3xl font-bold">Bienvenue sur Drop Box 🚀</h1>
    </main>
  );
}
