document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    document.querySelectorAll('.navlinks a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  document.querySelectorAll('.waveform').forEach(bars => {
    const heights = [18,34,22,48,30,56,26,40,20,44,32,52,24,38,28,20,42,26];
    heights.forEach((h,i) => {
      const s = document.createElement('span');
      s.style.height = h + 'px';
      s.style.animationDelay = (i * 0.09) + 's';
      bars.appendChild(s);
    });
  });
});
