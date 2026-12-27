/*
 * Huppend paashaasje, alleen te zien op eerste paasdag.
 *
 * De datum van Pasen wordt elk jaar opnieuw berekend, en de dag volgt de klok van
 * de bezoeker. Op alle andere dagen doet dit script niets. Bezoekers die in hun
 * systeem hebben ingesteld dat ze minder beweging willen, zien een haasje dat stilzit.
 */
(function () {
    'use strict';

    // Berekening van Meeus, Jones en Butcher, geldig voor de gregoriaanse kalender.
    function eerstePaasdag(jaar) {
        var a = jaar % 19;
        var b = Math.floor(jaar / 100);
        var c = jaar % 100;
        var d = Math.floor(b / 4);
        var e = b % 4;
        var f = Math.floor((b + 8) / 25);
        var g = Math.floor((b - f + 1) / 3);
        var h = (19 * a + b - d - g + 15) % 30;
        var i = Math.floor(c / 4);
        var k = c % 4;
        var l = (32 + 2 * e + 2 * i - h - k) % 7;
        var m = Math.floor((a + 11 * h + 22 * l) / 451);
        var n = h + l - 7 * m + 114;
        return { maand: Math.floor(n / 31), dag: (n % 31) + 1 };
    }

    function isEerstePaasdag(datum) {
        var pasen = eerstePaasdag(datum.getFullYear());
        return datum.getMonth() + 1 === pasen.maand && datum.getDate() === pasen.dag;
    }

    if (!isEerstePaasdag(new Date())) return;

    var minderBeweging = window.matchMedia('(prefers-reduced-motion: reduce)');

    var SPRONG = 0.62;       // duur van één sprong in seconden
    var AFZET = 0.2;         // deel van de sprong waarin het haasje door de knieën gaat
    var LANDING = 0.84;      // vanaf dit deel staat het weer op de grond
    var GROND = 142;         // hoogte van de grond in de tekening

    var laag = document.createElement('div');
    laag.className = 'paashaasje';
    laag.setAttribute('aria-hidden', 'true');
    laag.innerHTML =
        '<svg viewBox="0 0 140 150" focusable="false">' +
        '<ellipse data-deel="schaduw" cx="66" cy="143" rx="42" ry="4.5" fill="#000" opacity=".16"/>' +
        '<g data-deel="haas" stroke="#6f4a30" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">' +
        // Mandje met eieren op de rug
        '<g data-deel="mand">' +
        '<ellipse cx="29" cy="70" rx="8" ry="10.5" fill="#f29bb2" transform="rotate(-16 29 70)"/>' +
        '<ellipse cx="55" cy="69" rx="8" ry="10.5" fill="#8cc9e8" transform="rotate(14 55 69)"/>' +
        '<ellipse cx="42" cy="66" rx="8.5" ry="11.5" fill="#ffd766"/>' +
        '<path d="M34.6 64l3.7-3 3.7 3 3.7-3 3.7 3" fill="none" stroke="#fff" stroke-width="2.4"/>' +
        '<path d="M19 75h47l-5 24H25z" fill="#d9a45b"/>' +
        '<path d="M22 83h41M24 91h37" fill="none" stroke-width="1.6"/>' +
        '</g>' +
        '<g data-deel="oorAchter"><path d="M86 56C76 40 74 16 82 9c9-3 16 22 14 45z" fill="#b98457"/></g>' +
        '<g data-deel="pootVoorAchter"><path d="M80 112l3 25q1 5 6 5h5q3-5-3-8l-1-22" fill="#b98457"/></g>' +
        '<g data-deel="staart"><circle cx="20" cy="112" r="10.5" fill="#fff6e8"/></g>' +
        '<path d="M22 112c0-20 18-29 38-28 22 1 36 12 35 28-1 17-16 25-37 25-22 0-36-8-36-25z" fill="#d6a273"/>' +
        '<path d="M93 105c2 17-9 27-27 29 5-9 13-25 27-29z" fill="#fff0dc" stroke="none"/>' +
        '<g data-deel="pootVoor"><path d="M73 112l3 25q1 5 6 5h6q3-6-4-8l-1-22" fill="#d6a273"/></g>' +
        '<g data-deel="pootAchter">' +
        '<path d="M34 133h27q9 0 9 5 0 4-6 4H37q-8 0-8-5 0-4 5-4z" fill="#fff0dc"/>' +
        '<path d="M27 121c0-13 9-20 19-20s18 8 18 18-8 17-19 17-18-5-18-15z" fill="#d6a273"/>' +
        '</g>' +
        '<g data-deel="kop">' +
        '<g data-deel="oorVoor">' +
        '<path d="M92 56C86 36 89 10 99 6c10 0 13 28 6 50z" fill="#d6a273"/>' +
        '<path d="M96 50c-3-15-2-31 3-36 5 3 6 21 2 36z" fill="#f7b9b5" stroke="none"/>' +
        '</g>' +
        '<path d="M70 75c0-16 13-26 28-26 16 0 29 11 30 25 0 14-13 23-30 23-16 0-28-8-28-22z" fill="#d6a273"/>' +
        '<path d="M127 79c-2 11-14 17-28 17 0-10 8-18 17-19 5 0 9 0 11 2z" fill="#fff0dc" stroke="none"/>' +
        '<ellipse cx="95" cy="84" rx="6.5" ry="4.5" fill="#f59a94" opacity=".75" stroke="none"/>' +
        '<g data-deel="oog" stroke="none"><ellipse cx="107" cy="70" rx="5" ry="6" fill="#33201a"/>' +
        '<circle cx="108.8" cy="67.6" r="1.9" fill="#fff"/><circle cx="105.4" cy="72.6" r="1" fill="#fff"/></g>' +
        '<path d="M121 84q-3 5-8 3" fill="none" stroke-width="2"/>' +
        '<g data-deel="neus"><ellipse cx="124.5" cy="77.5" rx="4.4" ry="3.4" fill="#ee7f88" stroke-width="1.8"/></g>' +
        '<path d="M111 82l-13-2M111 86l-12 3" fill="none" stroke-width="1.2" opacity=".55"/>' +
        '</g></g></svg>';

    var stijl = document.createElement('style');
    stijl.textContent =
        '.paashaasje{position:fixed;left:0;bottom:0;bottom:env(safe-area-inset-bottom,0px);width:100%;height:170px;' +
        'overflow:hidden;z-index:900;pointer-events:none}' +
        '.paashaasje svg{position:absolute;left:0;bottom:4px;width:98px;height:105px;overflow:visible;will-change:transform}' +
        '@media (max-width:700px){.paashaasje svg{width:77px;height:82.5px}}' +
        '@media print{.paashaasje{display:none}}';

    var svg = laag.querySelector('svg');
    var delen = {};
    Array.prototype.forEach.call(laag.querySelectorAll('[data-deel]'), function (deel) {
        delen[deel.getAttribute('data-deel')] = deel;
    });

    var frame = 0;
    var vorige = 0;
    var tijd = 0;
    var breedte = 0;
    var maat = 0;
    var x = 0;
    var richting = 1;
    var stand = 'weg';       // weg, sprong of rust
    var klok = 0;            // tijd in de huidige stand
    var duur = 0;            // duur van de huidige rust of afwezigheid
    var sprongen = 0;        // sprongen tot de volgende rust
    var afstand = 0;

    function tussen(min, max) {
        return min + Math.random() * (max - min);
    }

    function draai(naam, hoek, px, py) {
        delen[naam].setAttribute('transform', 'rotate(' + hoek.toFixed(2) + ' ' + px + ' ' + py + ')');
    }

    // Een kort duwtje: 0 aan het begin en eind, 1 in het midden.
    function bult(t, begin, lengte) {
        var f = (t - begin) / lengte;
        return f <= 0 || f >= 1 ? 0 : Math.sin(f * Math.PI);
    }

    function meet() {
        breedte = laag.clientWidth;
        maat = svg.getBoundingClientRect().width;
        afstand = maat * 0.78;
    }

    function plaats() {
        svg.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0) scaleX(' + richting + ')';
    }

    // hoogte: hoe ver van de grond, rek: groter dan 1 is uitgerekt, kleiner is ingedrukt.
    function zetHouding(h) {
        delen.haas.setAttribute('transform',
            'translate(0 ' + (-h.hoogte).toFixed(2) + ') rotate(' + h.kantel.toFixed(2) + ' 62 ' + GROND + ') ' +
            'translate(62 ' + GROND + ') scale(' + (1 / Math.sqrt(h.rek)).toFixed(3) + ' ' + h.rek.toFixed(3) + ') ' +
            'translate(-62 ' + -GROND + ')');
        draai('oorVoor', h.oren + h.oorTik, 98, 54);
        draai('oorAchter', h.oren * 1.15 - 6, 90, 54);
        draai('kop', h.kop, 84, 86);
        draai('pootAchter', h.achter, 42, 118);
        draai('pootVoor', h.voor, 78, 112);
        draai('pootVoorAchter', h.voor * 1.2, 85, 112);
        draai('staart', h.staart, 30, 112);
        delen.mand.setAttribute('transform', 'translate(0 ' + h.mand.toFixed(2) + ')');
        delen.neus.setAttribute('transform', 'translate(0 ' + h.neus.toFixed(2) + ')');
        delen.oog.setAttribute('transform',
            'translate(0 70) scale(1 ' + (1 - 0.92 * h.knipper).toFixed(3) + ') translate(0 -70)');
        var schaduw = 1 - h.hoogte / 90;
        delen.schaduw.setAttribute('transform',
            'translate(66 0) scale(' + schaduw.toFixed(3) + ' 1) translate(-66 0)');
        delen.schaduw.setAttribute('opacity', (0.16 * schaduw).toFixed(3));
    }

    function rusthouding() {
        return {
            hoogte: 0, kantel: 0, rek: 1, oren: 0, oorTik: 0, kop: 0, achter: 0, voor: 0,
            staart: 0, mand: 0, neus: 0, knipper: 0
        };
    }

    function springhouding(f) {
        var h = rusthouding();
        if (f < AFZET) {
            var laagte = Math.sin(f / AFZET * Math.PI);
            h.rek = 1 - 0.13 * laagte;
            h.oren = -8 * laagte;
        } else if (f < LANDING) {
            var u = (f - AFZET) / (LANDING - AFZET);
            var boog = Math.sin(u * Math.PI);
            h.hoogte = 34 * 4 * u * (1 - u);
            h.kantel = -13 * Math.sin(u * Math.PI * 2) * (u < 0.5 ? 1 : 0.7);
            h.rek = 1 + 0.07 * boog;
            // De oren slepen achter de beweging aan: naar achteren bij het stijgen.
            h.oren = -30 * boog + 12 * bult(u, 0.6, 0.4);
            h.kop = 5 * Math.sin(u * Math.PI * 2);
            h.achter = u < 0.6 ? 48 * bult(u, 0, 0.6) : -20 * bult(u, 0.6, 0.4);
            h.voor = -46 * boog;
            h.staart = 10 * boog;
            h.mand = 3 * Math.sin(u * Math.PI * 2);
        } else {
            var na = Math.sin((f - LANDING) / (1 - LANDING) * Math.PI);
            h.rek = 1 - 0.1 * na;
            h.oren = 9 * na;
            h.mand = 2 * na;
        }
        h.knipper = 0;
        return h;
    }

    function zithouding(t) {
        var h = rusthouding();
        h.rek = 1 + 0.012 * Math.sin(t * 5);
        h.neus = 0.9 * Math.sin(t * 24) * (Math.sin(t * 3.2) > 0 ? 1 : 0);
        h.oorTik = 15 * bult(t, 0.5, 0.18) + 11 * bult(t, 0.7, 0.18);
        h.knipper = bult(t, 1, 0.16);
        h.kop = -7 * bult(t, 0.25, 1.4);
        h.staart = t > 1.2 && t < 1.7 ? 9 * Math.sin((t - 1.2) * 38) : 0;
        return h;
    }

    function wissel(nieuw, hoeLang) {
        stand = nieuw;
        klok = 0;
        duur = hoeLang || 0;
        laag.style.visibility = nieuw === 'weg' ? 'hidden' : 'visible';
    }

    function verschijn() {
        meet();
        x = richting > 0 ? -maat : breedte;
        sprongen = Math.round(tussen(3, 5));
        wissel('sprong');
    }

    function vooruit(dt) {
        klok += dt;
        if (stand === 'weg') {
            if (klok >= duur) verschijn();
            return;
        }
        if (stand === 'rust') {
            zetHouding(zithouding(klok));
            if (klok >= duur) {
                sprongen = Math.round(tussen(3, 6));
                wissel('sprong');
            }
            return;
        }

        var lucht = SPRONG * (LANDING - AFZET);
        var begin = SPRONG * AFZET;
        var van = Math.max(klok - dt, begin);
        var tot = Math.min(klok, begin + lucht);
        if (tot > van) x += richting * afstand * (tot - van) / lucht;
        zetHouding(springhouding(Math.min(klok / SPRONG, 1)));
        if (klok < SPRONG) return;

        if (richting > 0 ? x > breedte : x < -maat) {
            richting = -richting;
            wissel('weg', tussen(5, 10));
            return;
        }
        sprongen -= 1;
        var inBeeld = x > 0 && x < breedte - maat;
        if (sprongen <= 0 && inBeeld) wissel('rust', tussen(1.9, 3));
        else wissel('sprong');
    }

    function teken(nu) {
        // Na een pauze (tabblad op de achtergrond) gaat het haasje rustig verder.
        var dt = Math.min((nu - vorige) / 1000, 0.05);
        vorige = nu;
        tijd += dt;
        if (tijd > 1) {
            tijd = 0;
            if (!isEerstePaasdag(new Date())) {
                stop();
                return;
            }
        }
        vooruit(dt);
        plaats();
        frame = requestAnimationFrame(teken);
    }

    function zitStil() {
        meet();
        richting = -1;
        x = breedte - maat - 16;
        laag.style.visibility = 'visible';
        zetHouding(rusthouding());
        plaats();
    }

    function stop() {
        cancelAnimationFrame(frame);
        frame = 0;
        window.removeEventListener('resize', meet);
        window.removeEventListener('resize', zitStil);
        laag.remove();
        stijl.remove();
    }

    function start() {
        stop();
        if (!isEerstePaasdag(new Date())) return;
        document.head.appendChild(stijl);
        document.body.appendChild(laag);
        if (minderBeweging.matches) {
            window.addEventListener('resize', zitStil);
            zitStil();
            return;
        }
        meet();
        window.addEventListener('resize', meet);
        richting = 1;
        wissel('weg', 0.8);
        vorige = performance.now();
        frame = requestAnimationFrame(teken);
    }

    if (minderBeweging.addEventListener) minderBeweging.addEventListener('change', start);
    start();
})();
