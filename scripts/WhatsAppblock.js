
  (function () {
    var widget = document.getElementById('waWidget');
    var toggle = document.getElementById('waToggle');

    function setOpen(open) {
      widget.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!widget.classList.contains('open'));
    });

    // Close when clicking outside the menu
    document.addEventListener('click', function (e) {
      if (!widget.contains(e.target)) setOpen(false);
    });

    // Close with the Esc key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  })();

