/*
 * Vuurwerk op de achtergrond rond de jaarwisseling.
 *
 * Elk jaar te zien van 27 december t/m 2 januari, volgens de klok van de bezoeker.
 * Bij het openen van een pagina speelt het 5 seconden, daarna stopt het.
 * Buiten die periode doet dit script niets. Bezoekers die in hun systeem hebben
 * ingesteld dat ze minder beweging willen, krijgen geen vuurwerk te zien.
 */
(function () {
    'use strict';

    function inPeriode(datum) {
        var maand = datum.getMonth();
        var dag = datum.getDate();
        return (maand === 11 && dag >= 27) || (maand === 0 && dag <= 2);
    }

    if (!inPeriode(new Date())) return;

    var minderBeweging = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Diepe tinten op de lichte achtergrond, heldere tinten op de donkere.
    var KLEUREN = {
        light: ['#2d7a57', '#c8901a', '#c4473a', '#3b6fb0', '#8a4fa3'],
        dark: ['#7fe0ac', '#ffd36b', '#ff8a75', '#8cc0ff', '#d9a0f0']
    };
    var GOUD = { light: '#b9820f', dark: '#ffcf70' };
    // In seconden. Na LAATSTE_PIJL komt er niets meer bij, en in de laatste
    // UITDOVEN seconden vervaagt alles, zodat het niet abrupt ophoudt.
    var SPEELDUUR = 5;
    var LAATSTE_PIJL = 3;
    var UITDOVEN = 1;

    var STERKTE = { light: 0.8, dark: 0.9 };

    var canvas = document.createElement('canvas');
    canvas.className = 'vuurwerk';
    canvas.setAttribute('aria-hidden', 'true');

    var stijl = document.createElement('style');
    stijl.textContent =
        '.vuurwerk{position:fixed;top:0;left:0;width:100%;height:100%;z-index:-1;pointer-events:none}' +
        '@media print{.vuurwerk{display:none}}';

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var breedte = 0;
    var hoogte = 0;
    var pijlen = [];
    var vonken = [];
    var gloed = [];
    var speeltijd = 0;
    var wachttijd = 0;
    var vorige = 0;
    var frame = 0;

    function tussen(min, max) {
        return min + Math.random() * (max - min);
    }

    function kies(lijst) {
        return lijst[Math.floor(Math.random() * lijst.length)];
    }

    function thema() {
        return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function pasFormaatAan() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        breedte = canvas.clientWidth;
        hoogte = canvas.clientHeight;
        canvas.width = Math.round(breedte * dpr);
        canvas.height = Math.round(hoogte * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = 'round';
    }

    function schietAf() {
        // Op brede schermen meestal naast de tekst, zodat die goed leesbaar blijft.
        var x = Math.random();
        if (breedte >= 1000 && Math.random() < 0.75) {
            x = Math.random() < 0.5 ? tussen(0.05, 0.22) : tussen(0.78, 0.95);
        } else {
            x = 0.1 + x * 0.8;
        }
        var duur = tussen(0.9, 1.3);
        pijlen.push({
            startX: x * breedte + tussen(-40, 40),
            doelX: x * breedte,
            doelY: tussen(0.2, 0.5) * hoogte,
            tijd: 0,
            duur: duur
        });
    }

    function ontplof(x, y) {
        var t = thema();
        var soort = Math.random();
        var schaal = Math.max(0.6, Math.min(1.15, Math.min(breedte, hoogte) / 800));
        var treurwilg = soort < 0.25;
        var ring = soort > 0.8;
        var kleur = treurwilg ? GOUD[t] : kies(KLEUREN[t]);
        var tweede = Math.random() < 0.5 ? kies(KLEUREN[t]) : kleur;
        var aantal = ring ? 48 : 96;
        var kracht = tussen(340, 460) * schaal;
        var kanteling = tussen(0.35, 0.9);

        for (var i = 0; i < aantal; i++) {
            var hoek = (i / aantal) * Math.PI * 2 + tussen(-0.04, 0.04);
            // De wortel verdeelt de vonken gelijkmatig over de bol.
            var snelheid = ring ? kracht * 0.8 : kracht * Math.sqrt(tussen(0.04, 1));
            var leven = treurwilg ? tussen(1.9, 2.8) : tussen(1.2, 1.9);
            vonken.push({
                x: x,
                y: y,
                vx: Math.cos(hoek) * snelheid,
                vy: Math.sin(hoek) * snelheid * (ring ? kanteling : 1),
                kleur: !treurwilg && snelheid < kracht * 0.55 ? tweede : kleur,
                leven: leven,
                rest: leven,
                rem: treurwilg ? 2.4 : 2,
                val: treurwilg ? 95 : 60,
                staart: treurwilg ? 0.4 : 0.24,
                dikte: tussen(1.6, 2.6),
                twinkel: Math.random() < 0.3
            });
        }
        gloed.push({ x: x, y: y, kleur: kleur, straal: 110 * schaal, rest: 0.5 });
    }

    function lijn(x1, y1, x2, y2, dikte, sterkte) {
        ctx.globalAlpha = sterkte;
        ctx.lineWidth = dikte;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }

    function tekenGloed(dt, sterkte) {
        gloed = gloed.filter(function (g) {
            g.rest -= dt;
            if (g.rest <= 0) return false;
            var verloop = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.straal);
            verloop.addColorStop(0, g.kleur);
            verloop.addColorStop(1, g.kleur + '00');
            ctx.globalAlpha = sterkte * 0.35 * (g.rest / 0.5);
            ctx.fillStyle = verloop;
            ctx.fillRect(g.x - g.straal, g.y - g.straal, g.straal * 2, g.straal * 2);
            return true;
        });
    }

    function tekenPijlen(dt, sterkte, goud) {
        ctx.strokeStyle = goud;
        pijlen = pijlen.filter(function (p) {
            p.tijd += dt;
            var f = Math.min(p.tijd / p.duur, 1);
            var plek = function (deel) {
                var uit = 1 - Math.pow(1 - deel, 2);
                return [
                    p.startX + (p.doelX - p.startX) * uit,
                    hoogte + 10 + (p.doelY - hoogte - 10) * uit
                ];
            };
            var kop = plek(f);
            var midden = plek(Math.max(0, f - 0.05));
            var eind = plek(Math.max(0, f - 0.13));
            lijn(eind[0], eind[1], midden[0], midden[1], 1.2, sterkte * 0.35);
            lijn(midden[0], midden[1], kop[0], kop[1], 2, sterkte * 0.9);
            if (f < 1) return true;
            ontplof(p.doelX, p.doelY);
            return false;
        });
    }

    function tekenVonken(dt, sterkte) {
        vonken = vonken.filter(function (v) {
            v.rest -= dt;
            if (v.rest <= 0) return false;
            var rem = Math.exp(-v.rem * dt);
            v.vx *= rem;
            v.vy = v.vy * rem + v.val * dt;
            v.x += v.vx * dt;
            v.y += v.vy * dt;

            var over = v.rest / v.leven;
            var helder = sterkte * Math.min(1, over * 1.6);
            if (v.twinkel && over < 0.5) helder *= tussen(0.3, 1);
            // Het spoor groeit mee, zodat het nooit voorbij het punt van de knal begint.
            var staart = Math.min(v.staart, (v.leven - v.rest) * 0.6);
            var sx = v.vx * staart;
            var sy = v.vy * staart;
            ctx.strokeStyle = v.kleur;
            lijn(v.x - sx, v.y - sy, v.x - sx * 0.4, v.y - sy * 0.4, v.dikte * 0.6, helder * 0.35);
            lijn(v.x - sx * 0.4, v.y - sy * 0.4, v.x, v.y, v.dikte, helder);
            return true;
        });
    }

    function teken(nu) {
        // Na een pauze (tabblad op de achtergrond) gaat de animatie rustig verder.
        var dt = Math.min((nu - vorige) / 1000, 0.05);
        vorige = nu;

        speeltijd += dt;
        if (speeltijd >= SPEELDUUR) {
            stop();
            return;
        }

        wachttijd -= dt;
        if (wachttijd <= 0 && speeltijd < LAATSTE_PIJL) {
            schietAf();
            wachttijd = tussen(0.3, 0.7);
        }

        var t = thema();
        var sterkte = STERKTE[t] * Math.min(1, (SPEELDUUR - speeltijd) / UITDOVEN);
        ctx.clearRect(0, 0, breedte, hoogte);
        tekenGloed(dt, sterkte);
        tekenPijlen(dt, sterkte, GOUD[t]);
        tekenVonken(dt, sterkte);
        frame = requestAnimationFrame(teken);
    }

    function start() {
        if (frame || speeltijd >= SPEELDUUR) return;
        document.head.appendChild(stijl);
        document.body.appendChild(canvas);
        pasFormaatAan();
        window.addEventListener('resize', pasFormaatAan);
        vorige = performance.now();
        frame = requestAnimationFrame(teken);
    }

    function stop() {
        cancelAnimationFrame(frame);
        frame = 0;
        pijlen = [];
        vonken = [];
        gloed = [];
        window.removeEventListener('resize', pasFormaatAan);
        canvas.remove();
        stijl.remove();
    }

    function volgVoorkeur() {
        if (minderBeweging.matches) stop();
        else start();
    }

    if (minderBeweging.addEventListener) minderBeweging.addEventListener('change', volgVoorkeur);
    volgVoorkeur();
})();
