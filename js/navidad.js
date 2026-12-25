// Decoración navideña de la portada: luces, nieve y gorro en el logo.
// Se enciende sola del 1 de diciembre al 6 de enero; el resto del año no hace nada.
(function(){
  var hoy = new Date(), mes = hoy.getMonth(), dia = hoy.getDate();
  if (!(mes === 11 || (mes === 0 && dia <= 6))) return;
  document.documentElement.classList.add('navidad');
  var luces = document.getElementById('luces'), copos = document.getElementById('copos');
  var colores = ['#ff5a4f', '#ffd166', '#5fd38d', '#5aa9ff'], n = Math.max(10, Math.round(window.innerWidth / 62));
  var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), cable = document.createElementNS(ns, 'path');
  svg.setAttribute('viewBox', '0 0 ' + n + ' 30'); svg.setAttribute('preserveAspectRatio', 'none');
  var d = 'M0 0'; for (var k = 0; k < n; k++) d += 'Q' + (k + .5) + ' 22 ' + (k + 1) + ' 0';
  cable.setAttribute('d', d); cable.setAttribute('fill', 'none'); cable.setAttribute('stroke', '#3f8f62');
  cable.setAttribute('stroke-width', '1.6'); cable.setAttribute('vector-effect', 'non-scaling-stroke');
  svg.appendChild(cable); luces.appendChild(svg);
  for (var i = 0; i < n; i++){
    var l = document.createElement('i');
    l.style.left = 'calc(' + ((i + .5) * 100 / n) + '% - 5px)'; l.style.top = '10px';
    l.style.setProperty('--c', colores[i % 4]); l.style.animationDelay = (-(i % 4) * .65) + 's';
    luces.appendChild(l);
  }
  for (var j = 0; j < 46; j++){
    var c = document.createElement('i'), t = 2 + Math.random() * 4;
    c.style.width = c.style.height = t + 'px'; c.style.left = Math.random() * 100 + '%'; c.style.opacity = .25 + Math.random() * .5;
    c.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
    c.style.animationDuration = (11 + Math.random() * 13) + 's'; c.style.animationDelay = (-Math.random() * 24) + 's';
    copos.appendChild(c);
  }
})();
