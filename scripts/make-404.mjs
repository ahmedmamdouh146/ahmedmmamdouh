// Generates docs/404.html after `vite build --outDir docs`.
// GitHub Pages serves 404.html for unknown paths (e.g. /ahmedmmamdouh/about).
// The page is a copy of index.html plus a small script at the top of <head>
// that maps a known section name in the path to its anchor
// (/ahmedmmamdouh/about -> /ahmedmmamdouh/#about) and sends anything else
// back to the site root, so shared or typed section links stop hitting the
// Pages 404 screen. The emitted script avoids regex literals on purpose:
// keep it valid standalone JavaScript, it must run before anything else.
import { readFileSync, writeFileSync } from "node:fs";

const html = readFileSync("docs/index.html", "utf8");

const redirect = `<script>
  (function () {
    var sections = ["about", "journey", "experience", "projects", "skills", "certificates", "gallery", "contact", "cv", "top"];
    var segs = window.location.pathname.split("/").filter(function (s) { return s.length > 0; });
    if (segs.length < 2) return; // site root or direct 404.html view: load the app as-is
    var base = "/" + segs[0] + "/";
    var rest = segs.slice(1).join("/");
    if (sections.indexOf(rest) !== -1) {
      window.location.replace(base + "#" + rest);
    } else {
      window.location.replace(base);
    }
  })();
</script>`;

writeFileSync("docs/404.html", html.replace("<head>", "<head>\n" + redirect));
console.log("docs/404.html written");
