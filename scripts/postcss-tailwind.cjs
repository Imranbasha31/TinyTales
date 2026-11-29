const fs = require("fs");
const path = require("path");

let nativePluginFactory = null;
let nativeCheckDone = false;

function getNativeTailwindPostcss() {
  if (nativeCheckDone) return nativePluginFactory;
  nativeCheckDone = true;
  // Android linker blocks dlopen of .node addons stored on /storage/emulated/0
  if (process.platform === "android" && __dirname.startsWith("/storage/")) {
    return null;
  }
  try {
    nativePluginFactory = require("@tailwindcss/postcss");
  } catch {
    nativePluginFactory = null;
  }
  return nativePluginFactory;
}

const TAILWIND_AT_RULE_RE =
  /@(import|reference|theme|variant|config|plugin|apply|tailwind|utility)\b/;

function extractCandidates(srcDir, files) {
  const candidates = new Set();

  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "node_modules" || entry.name === ".next") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (/\.(tsx?|jsx?|mjs|cjs|mdx|html)$/.test(entry.name)) {
        files.push(full);
        const content = fs.readFileSync(full, "utf8");
        // Extract string literals & whitespace-separated utility tokens
        for (const match of content.matchAll(/[^\s"'`<>{};,]+/g)) {
          let token = match[0];
          // Trim stray wrapper punctuation when not inside arbitrary [...] syntax
          if (!token.includes("[")) {
            token = token.replace(/^[(:]+|[):]+$/g, "");
          } else {
            token = token.replace(/^\(+/, "").replace(/\)+$/, (end) => {
              const opens = (token.match(/\[/g) || []).length;
              const closes = (token.match(/\]/g) || []).length;
              return opens === closes ? "" : end;
            });
          }
          if (token && token.length <= 120) {
            candidates.add(token);
          }
        }
      }
    }
  }

  walk(srcDir);
  return [...candidates];
}

function createFallbackPlugin(opts = {}) {
  const baseDir = opts.base || process.cwd();
  const srcDir = path.join(baseDir, "src");

  return {
    postcssPlugin: "tailwindcss-purejs-fallback",
    async Once(root, { result, postcss }) {
      const from = result.opts.from || "";
      const rawCss = root.toString();

      if (!TAILWIND_AT_RULE_RE.test(rawCss)) {
        return;
      }

      const { compile, Polyfills } = require("tailwindcss");
      const isModuleCss = from.endsWith(".module.css");
      const deps = new Set();

      const compiler = await compile(rawCss, {
        base: from ? path.dirname(path.resolve(from)) : baseDir,
        from: from || undefined,
        polyfills: isModuleCss
          ? Polyfills.All ^ Polyfills.AtProperty
          : Polyfills.All,
        onDependency: (dep) => deps.add(path.resolve(dep)),
        async loadStylesheet(id, base) {
          let target;
          if (id === "tailwindcss") {
            target = require.resolve("tailwindcss/index.css", {
              paths: [baseDir],
            });
          } else if (id.startsWith("tailwindcss/")) {
            target = require.resolve(id, { paths: [baseDir] });
          } else {
            target = path.resolve(base, id);
          }
          deps.add(target);
          return {
            path: target,
            base: path.dirname(target),
            content: fs.readFileSync(target, "utf8"),
          };
        },
      });

      const scannedFiles = [];
      const candidates = extractCandidates(srcDir, scannedFiles);
      const compiledCss = compiler.build(candidates);

      for (const dep of deps) {
        if (dep !== from) {
          result.messages.push({
            type: "dependency",
            plugin: "tailwindcss-purejs-fallback",
            file: dep,
            parent: from,
          });
        }
      }

      for (const file of scannedFiles) {
        if (file !== from) {
          result.messages.push({
            type: "dependency",
            plugin: "tailwindcss-purejs-fallback",
            file,
            parent: from,
          });
        }
      }

      result.messages.push({
        type: "dir-dependency",
        plugin: "tailwindcss-purejs-fallback",
        dir: srcDir,
        glob: "**/*",
        parent: from,
      });

      const parsedRoot = postcss.parse(compiledCss, { from });
      root.removeAll();
      root.append(parsedRoot.nodes);
    },
  };
}

function tailwindPostcssPlugin(opts = {}) {
  const native = getNativeTailwindPostcss();
  if (native) {
    return native(opts);
  }
  return createFallbackPlugin(opts);
}

tailwindPostcssPlugin.postcss = true;

module.exports = tailwindPostcssPlugin;
