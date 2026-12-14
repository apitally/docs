// Opens the SDK links in the SDK reference sidebar (sdk-reference/links/) in the same tab.
// They point to other pages in these docs, but Mintlify opens every sidebar `url` in a new tab.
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
