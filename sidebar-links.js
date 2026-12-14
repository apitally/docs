// Mintlify opens sidebar pages that set `url` in a new tab, even when the URL is a page in these docs.
document.addEventListener(
  "click",
  (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('#navigation-items a[target="_blank"][href^="/"]');
    if (!link) return;
    event.preventDefault();
    window.mintlify.navigate(link.getAttribute("href"));
  },
  true,
);
