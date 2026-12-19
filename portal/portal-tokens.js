(function () {
  const TOKEN_PATHS = ["../tokens.json", "./tokens.json", "/tokens.json"];
  let tokens = null;

  loadTokens();

  async function loadTokens() {
    for (const path of TOKEN_PATHS) {
      try {
        const response = await fetch(path, { cache: "no-store" });
        if (!response.ok) continue;
        tokens = await response.json();
        window.SEDA_TOKENS = tokens;
        applyPortalTokens();
        window.dispatchEvent(new CustomEvent("seda-tokens-ready"));
        observeTheme();
        return;
      } catch (error) {
        // Try the next relative path. The portal can be opened from several folders.
      }
    }

    console.warn("SEDA AI: tokens.json was not loaded. CSS fallback values are being used.");
  }

  function observeTheme() {
    new MutationObserver((records) => {
      if (records.some((record) => record.attributeName === "data-theme")) {
        applyPortalTokens();
      }
    }).observe(document.documentElement, { attributes: true });
  }

  function applyPortalTokens() {
    if (!tokens) return;

    const root = document.documentElement;
    const modeName = root.dataset.theme === "light" ? "Light" : "Dark";
    const foundation = tokens.$collections?.foundation?.$modes?.["Mode 1"] || {};
    const semantic = tokens.$collections?.semantic?.$modes?.[modeName] || {};
    const css = new Map();

    collectLeafVars(foundation, "foundation", css);
    collectLeafVars(semantic, "semantic", css);

    collectColorVars(foundation.color, css);
    collectSemanticVars(semantic, css);

    for (const [name, leaf] of css) {
      const value = resolveToken(leaf, semantic, foundation);
      if (value !== "") root.style.setProperty(name, value);
    }
  }

  function collectLeafVars(node, prefix, css) {
    walkLeaves(node, [], (path, leaf) => {
      css.set(`--token-${prefix}-${path.join("-")}`, leaf);
    });
  }

  function collectColorVars(colorNode, css) {
    walkLeaves(colorNode, [], (path, leaf) => {
      const name = path.join("-");
      css.set(`--color-${name}`, leaf);
      css.set(`--seda-color-${name}`, leaf);
    });
  }

  function collectSemanticVars(semantic, css) {
    walkLeaves(semantic, [], (path, leaf) => {
      css.set(`--${path.join("-")}`, leaf);
      css.set(`--seda-${path.join("-")}`, leaf);
    });
  }

  function walkLeaves(node, path, visit) {
    if (!node || typeof node !== "object") return;
    if ("$value" in node) {
      visit(path, node);
    }

    for (const [key, value] of Object.entries(node)) {
      if (key.startsWith("$")) continue;
      walkLeaves(value, [...path, key], visit);
    }
  }

  // Both portal previews use the same resolver as the page, including local alpha.
  window.sedaResolveToken = resolveToken;
  function resolveToken(node, semantic, foundation, depth = 0) {
    if (node?.$value == null || depth > 16) return "";
    let value = String(node.$value);
    if (/^\{.+\}$/.test(value)) {
      const path = value.slice(1, -1).split(".");
      const target = getPath(semantic, path) ?? getPath(foundation, path);
      value = resolveToken(target, semantic, foundation, depth + 1);
    }
    const alpha = node.$extensions?.["com.kenymook.seda.colorOpacity"];
    if (!Number.isInteger(alpha) || alpha < 0 || alpha > 100) return value;
    if (/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(value)) {
      return value.slice(0, 7) + Math.round(255 * alpha / 100).toString(16).padStart(2, "0");
    }
    return value.replace(/^(oklch\([^/)]+?)(?:\s*\/[^)]+)?\)$/i, "$1 / " + alpha + "%)");
  }

  function getPath(root, path) {
    return path.reduce((node, key) => node?.[key], root);
  }
})();
