"use strict";
const printButton = document.getElementById("print-cv");
if (printButton) printButton.addEventListener("click", () => window.print());

document.querySelectorAll(".copy-bib").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const code = btn.parentElement?.querySelector("code")?.textContent || "";
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      const orig = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => { btn.textContent = orig; }, 1600);
    } catch {
      const range = document.createRange();
      const pre = btn.parentElement?.querySelector("code");
      if (pre) {
        range.selectNodeContents(pre);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    }
  });
});
