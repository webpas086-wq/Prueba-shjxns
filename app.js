/* ===== Edita aquí los datos del restaurante ===== */
var CONFIG = {
  whatsapp: '52664XXXXXXX',     // lada de país + número, sin espacios ni signos (ej. 5216641234567)
  facebook: '',                 // enlace completo de la página de Facebook
  instagram: '',                // enlace completo del Instagram
  horario: []                   // ej. ['Lunes a jueves: 1:00 – 10:00 p. m.', 'Viernes a domingo: 1:00 – 11:30 p. m.']
};
var MENU = {
  'Rolls': [
    ['California Roll', 'Cangrejo, pepino y aguacate.', 149],
    ['Philadelphia Roll', 'Salmón y queso crema.', 159],
    ['Spicy Tuna Roll', 'Atún con salsa picante.', 169],
    ['Roll Tempura', 'Camarón empanizado y aguacate.', 179],
    ['Dragon Roll', 'Anguila, pepino y aguacate por fuera.', 189]
  ],
  'Nigiri y sashimi': [
    ['Nigiri de salmón', '2 piezas.', 89],
    ['Nigiri de atún', '2 piezas.', 99],
    ['Sashimi de salmón', '5 piezas.', 159],
    ['Sashimi mixto', 'Salmón, atún y pescado blanco.', 219]
  ],
  'Entradas': [
    ['Edamames', 'Con sal de mar.', 79],
    ['Gyozas', '6 piezas, rellenas de cerdo.', 109],
    ['Tempura mixto', 'Verduras y camarón.', 129],
    ['Ensalada wakame', 'Alga, ajonjolí y aderezo de soya.', 95]
  ],
  'Bebidas': [
    ['Té verde', '', 45],
    ['Refresco', '', 45],
    ['Cerveza', '', 85],
    ['Sake', '', 120]
  ]
};
var DIRECCION = 'Sushi Factory Paseo Chapultepec Blvd. Agua Caliente 10387 Tijuana B.C.';

var $ = function (id) { return document.getElementById(id); };
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function aviso(t) { var el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(function () { el.classList.remove('on'); }, 2400); }

/* WhatsApp */
function wa(msg) {
  if (!CONFIG.whatsapp || /X/i.test(CONFIG.whatsapp)) { aviso('Falta configurar el número de WhatsApp.'); return; }
  window.open('https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(msg), '_blank');
}
$('pedir').addEventListener('click', function () { wa('Hola, quiero hacer un pedido en Sushi Factory.'); });

/* Menú por categorías */
var cats = Object.keys(MENU), act = cats[0];
function pintarMenu() {
  $('tabs').innerHTML = cats.map(function (c) { return '<button class="tab' + (c === act ? ' on' : '') + '" role="tab" data-c="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
  $('lista').innerHTML = MENU[act].map(function (x) {
    return '<div class="it"><h3>' + esc(x[0]) + '</h3><span class="pr">$' + x[2] + '</span>' + (x[1] ? '<p>' + esc(x[1]) + '</p>' : '') + '</div>';
  }).join('');
}
$('tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (b) { act = b.getAttribute('data-c'); pintarMenu(); } });
pintarMenu();

/* Reservación */
(function () {
  var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
  var hoy = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  $('fec').min = hoy; $('fec').value = hoy;
})();
$('form').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = $('fec').value.split('-'), fecha = f[2] + '/' + f[1] + '/' + f[0];
  wa('Hola, quiero reservar una mesa en Sushi Factory.\nNombre: ' + $('nom').value.trim() + '\nPersonas: ' + $('per').value + '\nFecha: ' + fecha + '\nHora: ' + $('hor').value);
});

/* Ubicación, horario y contacto */
$('mapa').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(DIRECCION);
$('hor-txt').innerHTML = CONFIG.horario.length ? CONFIG.horario.map(esc).join('<br>') : 'Escríbenos por WhatsApp para confirmar los horarios.';
var r = '<a class="l" href="#" id="wabtn">WhatsApp</a>';
if (CONFIG.facebook) r += '<a class="l" href="' + esc(CONFIG.facebook) + '" target="_blank" rel="noopener">Facebook</a>';
if (CONFIG.instagram) r += '<a class="l" href="' + esc(CONFIG.instagram) + '" target="_blank" rel="noopener">Instagram</a>';
$('redes').innerHTML = r;
$('wabtn').addEventListener('click', function (e) { e.preventDefault(); wa('Hola, tengo una pregunta sobre Sushi Factory.'); });
$('anio').textContent = new Date().getFullYear();

/* Barra que se oscurece al bajar + aparición al hacer scroll */
function barra() { $('nav').classList.toggle('sol', window.scrollY > 24); }
window.addEventListener('scroll', barra, { passive: true }); barra();
var rv = document.querySelectorAll('.rv');
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .12 });
  rv.forEach(function (el, i) { el.style.transitionDelay = (el.closest('.hero') ? i * 90 : 0) + 'ms'; io.observe(el); });
} else { rv.forEach(function (el) { el.classList.add('in'); }); }
/* Mosaico de categorías */
$('bento').innerHTML = cats.map(function (c, i) {
  var n = MENU[c].length, min = Math.min.apply(null, MENU[c].map(function (x) { return x[2]; }));
  return '<button class="bt" data-c="' + esc(c) + '"><span class="ar">→</span><span class="n">0' + (i + 1) + '</span><span><h3>' + esc(c) + '</h3><p class="d">' + n + ' opciones · desde $' + min + '</p></span></button>';
}).join('');
$('bento').addEventListener('click', function (e) {
  var b = e.target.closest('[data-c]'); if (!b) return;
  act = b.getAttribute('data-c'); pintarMenu();
  $('menu').scrollIntoView({ behavior: 'smooth' });
});
