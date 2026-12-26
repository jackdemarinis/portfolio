document.addEventListener('DOMContentLoaded', () => {
  const text = 'Software engineer working in embedded systems, AI automation, C++, and Python.';
  const target = document.getElementById('typewriter');
  let index = 0;

  function typeWriter() {
    if (index < text.length) {
      target.textContent += text.charAt(index);
      index++;
      setTimeout(typeWriter, 75);
    } else {
      target.classList.add('typing-done');
    }
  }

  setTimeout(typeWriter, 1000);
});

function reveal() {
  const reveals = document.querySelectorAll('.reveal');
  for (const element of reveals) {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 150;
    if (elementTop < windowHeight - revealPoint) {
      element.classList.add('reveal-visible');
    }
  }
}
window.addEventListener('scroll', reveal);
reveal();

(function renderTimeline() {
  const anchor = new Date(2022, 11, 1).getTime();
  const now = Date.now();
  const total = now - anchor;
  const parse = (v) => v === 'present' ? now : new Date(v + 'T00:00:00').getTime();
  const pct = (t) => ((t - anchor) / total) * 100;

  document.querySelectorAll('.timeline-bar[data-start]').forEach((bar) => {
    const start = parse(bar.dataset.start);
    const end = parse(bar.dataset.end || 'present');
    bar.style.setProperty('--start', pct(start).toFixed(2) + '%');
    bar.style.setProperty('--span', (pct(end) - pct(start)).toFixed(2) + '%');
  });

  document.querySelectorAll('.timeline-scale span[data-date]').forEach((span) => {
    const t = parse(span.dataset.date);
    span.style.setProperty('--marker', pct(t).toFixed(2) + '%');
  });
})();
