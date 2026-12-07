(function () {
  var widget = document.getElementById('waWidget');
  var toggle = document.getElementById('waToggle');
  if (!widget || !toggle) return;

  function setOpen(open) {
    widget.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!widget.classList.contains('open'));
  });

  document.addEventListener('click', function (e) {
    if (!widget.contains(e.target)) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
})();
