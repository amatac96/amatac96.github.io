(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Close' : 'Menu';
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  // Type the first command
  var typed = document.getElementById('typed');
  if (typed && !reduce) {
    var text = typed.getAttribute('data-text');
    typed.textContent = '';
    var i = 0;
    (function step() {
      typed.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(step, 90);
    })();
  }

  if ('IntersectionObserver' in window && !reduce) {
    var items = document.querySelectorAll('.service, .project, .domain, .skill-group, .edu, #contact .window');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    items.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
})();
