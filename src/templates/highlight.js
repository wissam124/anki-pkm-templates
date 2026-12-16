
  (() => {
    const blocks = document.querySelectorAll(".prettify-code pre > code");
    if (!blocks.length) return;

    function highlightBlocks() {
      for (const code of blocks) {
        if (!code.isConnected || code.dataset.highlighted) continue;
        const language = [...code.parentElement.classList]
          .find(name => name.startsWith("src-"))?.slice(4);
        if (!language || !window.hljs?.getLanguage(language)) continue;
        code.querySelectorAll(".linenr").forEach(number => number.remove());
        // textContent omits HTML line breaks. Preserve them as literal newlines.
        code.querySelectorAll("br").forEach(lineBreak => {
          lineBreak.replaceWith(document.createTextNode("\n"));
        });
        code.textContent = code.textContent;
        code.classList.add("language-" + language);
        window.hljs.highlightElement(code);
      }
    }

    if (!document.getElementById("pkm-highlight-css")) {
      const stylesheet = document.createElement("link");
      stylesheet.id = "pkm-highlight-css";
      stylesheet.rel = "stylesheet";
      stylesheet.href = "_highlight.css";
      document.head.appendChild(stylesheet);
    }
    if (window.hljs) {
      highlightBlocks();
      return;
    }
    const pending = document.getElementById("pkm-highlight-js");
    if (pending) {
      pending.addEventListener("load", highlightBlocks, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.id = "pkm-highlight-js";
    script.src = "_highlight.min.js";
    script.addEventListener("load", highlightBlocks, { once: true });
    script.addEventListener("error", () => script.remove(), { once: true });
    document.head.appendChild(script);
  })();
