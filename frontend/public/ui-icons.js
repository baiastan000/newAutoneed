(() => {
  const shapes = {
    "☰": '<path d="M4 7h16M4 12h16M4 17h16"/>',
    "☀": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    "☾": '<path d="M20.5 14.2A8.3 8.3 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>',
    "♡": '<path d="M20.2 8.7c0 4.1-8.2 10-8.2 10s-8.2-5.9-8.2-10a4.2 4.2 0 0 1 7.7-2.3.6.6 0 0 0 1 0 4.2 4.2 0 0 1 7.7 2.3Z"/>',
    "♙": '<circle cx="12" cy="8" r="3.3"/><path d="M5.5 20c.5-3.5 2.8-5.3 6.5-5.3s6 1.8 6.5 5.3"/>',
    "⚙": '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z"/>',
    "✦": '<path d="m12 2 2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3L12 2Z"/>',
    "◇": '<path d="m12 3 9 9-9 9-9-9 9-9Z"/>', "▤": '<path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"/>',
    "◷": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', "▦": '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18M15 9v12"/>',
    "◈": '<path d="m12 2 2.1 6.1L20 10l-5.9 1.9L12 18l-2.1-6.1L4 10l5.9-1.9L12 2Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>',
    "◉": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>', "▣": '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h8v8H8z"/>',
    "✎": '<path d="m4 16.5-.8 4.3 4.3-.8L19.8 7.7a2.1 2.1 0 0 0-3-3L4 16.5Z"/><path d="m15.5 6.5 3 3"/>',
    "✕": '<path d="m18 6-12 12M6 6l12 12"/>', "♧": '<path d="M12 21V9m0 6c-5 0-8-2.7-8-6a4 4 0 0 1 7.6-1.7A4 4 0 0 1 20 9c0 3.3-3 6-8 6Zm0-6c-2-2-2-4 0-6 2 2 2 4 0 6Z"/>',
    "♢": '<path d="m12 3 8 9-8 9-8-9 8-9Z"/><path d="M4 12h16"/>', "▱": '<path d="m3 8 2-3h14l2 3v9H3V8Z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    "∞": '<path d="M8.5 8C4 8 4 16 8.5 16c3.5 0 7-8 10.5-8s3.5 8 0 8S12 8 8.5 8Z"/>', "⌖": '<circle cx="12" cy="12" r="7"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3m-10-3v6m-3-3h6"/>',
    "↪": '<path d="M15 14 20 9l-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h2"/>', "✧": '<path d="m12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3Z"/>',
    "❌": '<path d="m18 6-12 12M6 6l12 12"/>', "✓": '<path d="m5 12 4 4L19 6"/>',
    "⚠": '<path d="M10.3 3.9 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 3h.01"/>',
    "📱": '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>', "🛒": '<path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
    "★": '<path d="m12 3 2.7 5.6 6.2.9-4.5 4.4 1.1 6.2-5.5-2.9-5.5 2.9 1.1-6.2-4.5-4.4 6.2-.9L12 3Z"/>',
    "☆": '<path d="m12 3 2.7 5.6 6.2.9-4.5 4.4 1.1 6.2-5.5-2.9-5.5 2.9 1.1-6.2-4.5-4.4 6.2-.9L12 3Z"/>',
  };
  const ignored = new Set(["SCRIPT", "STYLE", "TEXTAREA", "SVG", "CODE", "PRE"]);
  function convert(root) {
    if (!root || root.closest?.("#profile-root, #root")) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.parentElement || ignored.has(node.parentElement.tagName) || node.parentElement.closest(".ui-icon")) return NodeFilter.FILTER_REJECT;
        return [...node.nodeValue].some(char => shapes[char]) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      for (const char of node.nodeValue) {
        if (!shapes[char]) { fragment.append(document.createTextNode(char)); continue; }
        const icon = document.createElement("span");
        icon.className = "ui-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${shapes[char]}</svg>`;
        fragment.append(icon);
      }
      node.replaceWith(fragment);
    });
  }
  function convertCartButtons() {
    document.querySelectorAll(".cart-button").forEach(button => {
      const label = button.querySelector("span:not(.ui-icon)");
      if (!label) return;
      const text = label.textContent.trim();
      button.setAttribute("aria-label", text || "Cart");
      button.title = text || "Cart";
      label.className = "ui-icon";
      label.setAttribute("aria-hidden", "true");
      label.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${shapes["🛒"]}</svg>`;
    });
  }
  function start() {
    convert(document.body);
    convertCartButtons();
    new MutationObserver(records => {
      records.forEach(record => {
        if (record.type === "characterData") convert(record.target.parentElement);
        record.addedNodes?.forEach(node => { if (node.nodeType === Node.ELEMENT_NODE) convert(node); });
      });
      convertCartButtons();
    }).observe(document.body, {subtree:true, childList:true, characterData:true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true});
  else start();
})();
