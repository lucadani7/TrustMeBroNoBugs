"use client";

import { useEffect } from "react";

let hasLogged = false;

/** For the one client who opens DevTools during the call. */
export function DevToolsMessages() {
  useEffect(() => {
    // Strict Mode runs effects twice in development. One confession is enough.
    if (hasLogged) return;
    hasLogged = true;

    console.warn("TODO: remove this before the client call");
    console.error("Cannot read properties of undefined (reading 'deadline')");
    console.warn("[auth] Password check skipped: works on my machine");
    console.warn("[analytics] 0 real users found, using Math.random() instead");
    console.error("Failed to load backend: it is on PTO until further notice");
    console.info("You opened DevTools. Please act surprised during the demo.");
  }, []);

  return null;
}
