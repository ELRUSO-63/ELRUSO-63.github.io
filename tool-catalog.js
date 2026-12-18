(function (root, factory) {
  const catalog = factory();
  if (typeof module === "object" && module.exports) module.exports = catalog;
  if (root) root.ToolCatalog = catalog;
})(typeof window !== "undefined" ? window : globalThis, function () {
  function normalizeName(name) {
    return String(name).normalize("NFKC").toLowerCase().replace(/\s+/g, "");
  }

  function uniqueByName(tools) {
    const seen = new Set();
    return tools.filter(tool => {
      const key = normalizeName(tool[0]);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  return Object.freeze({ normalizeName, uniqueByName });
});
