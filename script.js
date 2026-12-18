// Billing toggle (Monthly / Yearly)
var m = document.getElementById('m');
var y = document.getElementById('y');

function setBilling(yearly) {
  m.className = yearly ? '' : 'on';
  y.className = yearly ? 'on' : '';
  document.querySelectorAll('.am').forEach(function (e) {
    e.textContent = yearly ? e.dataset.y : e.dataset.m;
  });
  document.querySelectorAll('.old').forEach(function (e) {
    e.textContent = yearly ? '$' + e.dataset.o : '';
  });
}
m.onclick = function () { setBilling(false); };
y.onclick = function () { setBilling(true); };

// Light / dark mode
var root = document.documentElement;
try {
  var saved = localStorage.getItem('theme');
  if (saved) root.setAttribute('data-theme', saved);
} catch (e) {}

document.getElementById('theme').onclick = function () {
  var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
};

// Mobile menu
document.getElementById('burger').onclick = function () {
  document.getElementById('links').classList.toggle('open');
};