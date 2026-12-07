// Agencia Market Land — small vanilla helpers (no dependencies)
(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (toggle && header) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) {
        header.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Gallery lightbox using native <dialog>
  var dialog = document.querySelector('.lightbox');
  if (dialog && dialog.showModal) {
    var img = dialog.querySelector('img');
    var caption = dialog.querySelector('p');
    document.querySelectorAll('[data-lightbox]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = btn.querySelector('img');
        img.src = btn.getAttribute('data-lightbox');
        img.alt = src ? src.alt : '';
        caption.textContent = src ? src.alt : '';
        dialog.showModal();
      });
    });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || e.target.closest('.lightbox-close')) dialog.close();
    });
  }

  // Contact form → opens the visitor's email client with the brief prefilled.
  // To receive submissions directly, point the form at Formspree (or similar) instead.
  var form = document.querySelector('[data-mailto-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var body = [
        'Nombre: ' + d.get('nombre'),
        'Empresa / marca: ' + d.get('empresa'),
        'Teléfono: ' + d.get('telefono'),
        'Servicio: ' + d.get('servicio'),
        'Ciudad(es): ' + d.get('ciudad'),
        '',
        d.get('mensaje')
      ].join('\n');
      var subject = 'Cotización de activación — ' + (d.get('empresa') || d.get('nombre'));
      window.location.href = 'mailto:contacto@agenciaml.com.mx?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
