/* Preview 22 boot: default to the light "Aurora" identity.
 * Only sets the theme when the visitor has not chosen one, so the header
 * theme switch keeps working. Inlined (not deferred) before first paint. */
try {
  if (!localStorage.getItem("sahand12-theme")) document.documentElement.dataset.theme = "light";
} catch (e) {
  document.documentElement.dataset.theme = "light";
}
