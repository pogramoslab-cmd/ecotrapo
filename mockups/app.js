(function () {
  const tabs = Array.from(document.querySelectorAll('.variant-tab'));
  const variants = Array.from(document.querySelectorAll('.variant'));

  function showVariant(name, moveFocus) {
    tabs.forEach(function (tab) {
      const selected = tab.dataset.variant === name;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    variants.forEach(function (variant) {
      const visible = variant.dataset.theme === name;
      variant.hidden = !visible;
      variant.classList.toggle('is-visible', visible);
    });
    if (moveFocus) document.querySelector('[data-variant="' + name + '"]').focus();
    if (window.location.hash !== '#showcase') history.replaceState(null, '', '#showcase');
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { showVariant(tab.dataset.variant, false); });
    tab.addEventListener('keydown', function (event) {
      let nextIndex = index;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex !== index || event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        showVariant(tabs[nextIndex].dataset.variant, true);
      }
    });
  });
}());
