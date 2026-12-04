document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.copy);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      const previous = button.textContent;
      button.textContent = 'Copied';
      window.setTimeout(() => { button.textContent = previous; }, 1800);
    } catch {
      button.textContent = 'Select and copy the text above';
    }
  });
});

const researchMenu = document.querySelector('.research-menu');

researchMenu.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') researchMenu.open = true;
});

researchMenu.addEventListener('pointerleave', (event) => {
  if (event.pointerType === 'mouse') researchMenu.open = false;
});

researchMenu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    researchMenu.open = false;
    researchMenu.querySelector('summary').focus();
  }
});
