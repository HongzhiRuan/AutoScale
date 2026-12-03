const button = document.querySelector('.copy-bibtex-btn');
const citation = document.querySelector('#bibtex-code');
const status = document.querySelector('#copy-status');

button.hidden = false;
button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    button.textContent = 'Copied';
    status.textContent = 'BibTeX copied to the clipboard.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(citation);
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = 'BibTeX selected';
    status.textContent = 'BibTeX selected. Use your browser’s copy command.';
  }
});
