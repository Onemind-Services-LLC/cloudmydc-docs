// html-minifier-terser has no patched release; forward to the patched `html-minifier` (ESM-only, hence import()).
exports.minify = async (html, options) =>
  (await import('html-minifier')).minify(html, options);
