/* Preview 24 boot: default to the dark "Lava Forge" identity.
 * Only sets the theme when the visitor has not chosen one, so the header
 * theme switch keeps working. Inlined (not deferred) before first paint. */
try {
  if (!localStorage.getItem("sahand12-theme")) document.documentElement.dataset.theme = "dark";
} catch (e) {
  document.documentElement.dataset.theme = "dark";
}
