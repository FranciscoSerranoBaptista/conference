/**
 * Shared by the root layout (server) and AppearanceToggle (client). It lives
 * outside the "use client" file because a server component that imports from
 * a client module gets a client reference, not the value.
 */
export const APPEARANCE_KEY = "appearance";

/**
 * Runs in <head> before the first paint: sets <html data-appearance> from the
 * stored choice or, when there is none, from the system setting, and keeps
 * following the system until the reader chooses. A fixed string with no input,
 * so it is safe to inline.
 */
export const APPEARANCE_SCRIPT = `(function(){try{var d=document.documentElement,m=window.matchMedia("(prefers-color-scheme: dark)");function a(){var v=localStorage.getItem("${APPEARANCE_KEY}");d.setAttribute("data-appearance",v==="dark"||v==="light"?v:(m.matches?"dark":"light"))}a();m.addEventListener("change",a)}catch(e){}})()`;
