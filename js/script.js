// === PARTÍCULAS FLOTANTES ===
(function () {
    const cont = document.getElementById('particulas');
    if (!cont) return;
    for (let i = 0; i < 25; i++) {
        const p = document.createElement('div');
        p.className = 'particula';
        const size = Math.random() * 4 + 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 15 + 10) + 's';
        p.style.animationDelay = Math.random() * 15 + 's';
        p.style.background = Math.random() > 0.5 ? '#FACC15' : '#F97316';
        p.style.boxShadow = `0 0 ${size * 3}px ${p.style.background}`;
        cont.appendChild(p);
    }
})();

// === SPOTLIGHT QUE SIGUE AL MOUSE ===
(function () {
    const spot = document.getElementById('spotlight');
    if (!spot) return;
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let cx = mx, cy = my;
    document.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; });
    (function animateSpot() {
        cx += (mx - cx) * 0.08;
        cy += (my - cy) * 0.08;
        spot.style.left = cx + 'px';
        spot.style.top = cy + 'px';
        requestAnimationFrame(animateSpot);
    })();
})();

// === TILT 3D EN LA TARJETA ===
(function () {
    const wrap = document.getElementById('tarjetaWrap');
    const tarjeta = document.getElementById('tarjeta');
    if (!wrap || !tarjeta) return;
    wrap.addEventListener('mousemove', function (e) {
        const r = wrap.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        tarjeta.style.transform = 'rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg)';
    });
    wrap.addEventListener('mouseleave', function () {
        tarjeta.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
})();

// === VCARD ===
function descargarVCard() {
    var vcard = 'BEGIN:VCARD\n' +
        'VERSION:3.0\n' +
        'FN:Tecñaño Solutions\n' +
        'ORG:Tecñaño Solutions\n' +
        'TITLE:Automatización · Agentes IA · Sistemas a Medida\n' +
        'TEL;TYPE=CELL:+593981638097\n' +
        'EMAIL:tecnanosolution@gmail.com\n' +
        'URL:https://tecnanosolutions.com\n' +
        'ADR;TYPE=WORK:;;Quito;;;;Ecuador\n' +
        'NOTE:Diseñamos agentes de IA, asistentes de voz y sistemas a medida que automatizan tu negocio 24/7.\n' +
        'END:VCARD';
    var blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'TecnanoSolutions.vcf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    mostrarToast('✓ Contacto descargado');
}

// === COMPARTIR ===
function compartirTarjeta() {
    var datos = {
        title: 'Tecñaño Solutions',
        text: 'Automatización, agentes IA y sistemas a medida — Tecñaño Solutions',
        url: window.location.origin + '/index.html'
    };
    if (navigator.share) {
        navigator.share(datos).catch(function () {});
    } else {
        navigator.clipboard.writeText(datos.url).then(function () {
            mostrarToast('✓ Enlace copiado');
        }).catch(function () {});
    }
}

// === TOAST ===
function mostrarToast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 2200);
}
