document.addEventListener('DOMContentLoaded', function () {

    /* ── DOM references ── */
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const introScreen     = document.getElementById('introScreen');
    const mainContent     = document.getElementById('mainContent');
    const audio           = document.getElementById('bgMusic');
    const playBtn         = document.getElementById('playBtn');
    const albumArt        = document.getElementById('albumArt');
    const vinylRing       = document.getElementById('vinylRing');
    const equalizer       = document.getElementById('equalizer');
    const sparklesCont    = document.getElementById('sparklesContainer');
    const curtain         = document.getElementById('flowerCurtain');
    const fcLeft          = curtain.querySelector('.fc-left');
    const fcRight         = curtain.querySelector('.fc-right');


    /* ================================================================
       1. FALLING PETALS
       ================================================================ */
    const PETALS = ['🌸', '🌹', '🌺', '🌷', '🌼', '✿'];

    function spawnPetal() {
        const el = document.createElement('div');
        el.className = 'petal';
        el.textContent = PETALS[Math.floor(Math.random() * PETALS.length)];
        const dur = 5 + Math.random() * 5;
        el.style.cssText = `
            left:${Math.random() * 100}vw;
            font-size:${10 + Math.random() * 14}px;
            opacity:${0.35 + Math.random() * 0.5};
            animation-duration:${dur}s;
            animation-delay:${Math.random() * 1.5}s;
        `;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), (dur + 2) * 1000);
    }

    for (let i = 0; i < 6; i++) setTimeout(spawnPetal, i * 350);
    setInterval(spawnPetal, 700);


    /* ================================================================
       2. SPARKLES on intro screen
       ================================================================ */
    const SPARKLE_SYMS   = ['✦', '✧', '⋆', '★', '✨', '·'];
    const SPARKLE_COLORS = ['#f7a8c0', '#f4d0da', '#ffffff', '#fce4ec', '#ffb3cb'];

    function spawnSparkle() {
        const el  = document.createElement('div');
        el.className = 'sparkle';
        const dur = 1 + Math.random() * 1.2;
        el.textContent = SPARKLE_SYMS[Math.floor(Math.random() * SPARKLE_SYMS.length)];
        el.style.cssText = `
            left:${Math.random() * 100}%;
            top:${Math.random() * 100}%;
            font-size:${8 + Math.random() * 16}px;
            color:${SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)]};
            animation-duration:${dur}s;
        `;
        sparklesCont.appendChild(el);
        setTimeout(() => el.remove(), dur * 1000 + 200);
    }

    const sparkleTimer = setInterval(spawnSparkle, 250);


    /* ================================================================
       3. LARGE FLOWERS BURST onto main page when curtain opens
       ================================================================ */
    const BURST_CFG = [
        { e: '🌹', top: '3%',  left: '2%',    size: '7rem',   d: 0    },
        { e: '🌸', top: '5%',  right: '3%',   size: '6.5rem', d: 0.1  },
        { e: '🌺', top: '43%', left: '0.5%',  size: '8rem',   d: 0.06 },
        { e: '🌷', top: '40%', right: '1%',   size: '7rem',   d: 0.16 },
        { e: '🌸', top: '86%', left: '3%',    size: '6.5rem', d: 0.08 },
        { e: '🌹', top: '82%', right: '2%',   size: '7.5rem', d: 0.2  },
        { e: '🌺', top: '1%',  left: '44%',   size: '5.5rem', d: 0.13 },
        { e: '🌷', top: '91%', left: '46%',   size: '6rem',   d: 0.18 },
        { e: '🌸', top: '62%', left: '0%',    size: '5rem',   d: 0.07 },
        { e: '🌹', top: '58%', right: '0.5%', size: '5.5rem', d: 0.14 },
    ];

    function flowerBurst() {
        BURST_CFG.forEach(cfg => {
            const el  = document.createElement('div');
            el.className = 'page-flower';
            const pos = `top:${cfg.top};` +
                        (cfg.left  ? `left:${cfg.left};`   : '') +
                        (cfg.right ? `right:${cfg.right};` : '');
            el.textContent = cfg.e;
            el.style.cssText = `
                ${pos}
                font-size:${cfg.size};
                transition:
                    opacity   0.7s ease ${cfg.d}s,
                    transform 0.7s cubic-bezier(0.34,1.56,0.64,1) ${cfg.d}s;
            `;
            document.body.appendChild(el);

            requestAnimationFrame(() => requestAnimationFrame(() => {
                el.style.opacity   = '0.65';
                el.style.transform = 'scale(1) rotate(0deg)';
            }));

            setTimeout(() => {
                el.style.animation =
                    `pageFlowerFloat ${5 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 2}s`;
            }, 750 + cfg.d * 1000);
        });
    }


    /* ================================================================
       4. ENVELOPE OPEN → curtain drops → splits → page revealed
       ================================================================ */
    envelopeWrapper.addEventListener('click', function () {
        if (envelopeWrapper.classList.contains('opening')) return;
        envelopeWrapper.classList.add('opening');

        // t=600ms  — rose-wall curtain wipes down
        setTimeout(() => curtain.classList.add('show'), 600);

        // t=1100ms — fade out intro behind the curtain
        setTimeout(() => {
            introScreen.style.opacity = '0';
            introScreen.style.pointerEvents = 'none';
            clearInterval(sparkleTimer);
        }, 1100);

        // t=1900ms — swap screens
        setTimeout(() => {
            introScreen.classList.add('hidden');
            mainContent.classList.remove('hidden');
        }, 1900);

        // t=2100ms — curtain splits left & right
        setTimeout(() => {
            fcLeft.classList.add('slide-left');
            fcRight.classList.add('slide-right');
        }, 2100);

        // t=2300ms — large flowers burst onto the page
        setTimeout(flowerBurst, 2300);

        // t=3600ms — hide curtain remnants, start song
        setTimeout(() => {
            curtain.classList.add('hidden');
            audio.play().catch(() => {});
        }, 3600);
    });


    /* ================================================================
       5. PLAY / PAUSE
       ================================================================ */
    function applyPlayState(playing) {
        if (playing) {
            playBtn.innerHTML = '<span class="btn-icon">⏸</span><span class="btn-label">Pause Song</span>';
            playBtn.classList.add('playing');
            albumArt.classList.add('spinning');
            vinylRing.classList.add('spinning');
            equalizer.classList.add('playing');
        } else {
            playBtn.innerHTML = '<span class="btn-icon">▶</span><span class="btn-label">Play Song</span>';
            playBtn.classList.remove('playing');
            albumArt.classList.remove('spinning');
            vinylRing.classList.remove('spinning');
            equalizer.classList.remove('playing');
        }
    }

    audio.addEventListener('play',  () => applyPlayState(true));
    audio.addEventListener('pause', () => applyPlayState(false));

    playBtn.addEventListener('click', function (e) {
        // Ripple effect
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const rect = playBtn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.cssText = `
            width:${size}px; height:${size}px;
            left:${e.clientX - rect.left - size / 2}px;
            top:${e.clientY - rect.top  - size / 2}px;
        `;
        playBtn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);

        if (audio.paused) audio.play();
        else              audio.pause();
    });


    /* ================================================================
       6. SCROLL REVEAL
       ================================================================ */
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.14 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


    /* ================================================================
       7. FLOATING HEARTS in footer
       ================================================================ */
    const footer     = document.querySelector('.sea-footer');
    const HEART_SYMS = ['💕', '💗', '💖', '💓', '🌹', '💝'];
    let heartInterval = null;

    function spawnHeart() {
        if (!footer) return;
        const el  = document.createElement('div');
        el.className = 'heart-float';
        const dur = 2 + Math.random() * 2;
        el.textContent = HEART_SYMS[Math.floor(Math.random() * HEART_SYMS.length)];
        el.style.cssText = `
            left:${Math.random() * 90}%;
            animation-duration:${dur}s;
            --dx:${(Math.random() * 60 - 30).toFixed(0)}px;
        `;
        footer.appendChild(el);
        setTimeout(() => el.remove(), dur * 1000 + 200);
    }

    const footerObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting && !heartInterval) {
                heartInterval = setInterval(spawnHeart, 900);
            } else if (!entry.isIntersecting && heartInterval) {
                clearInterval(heartInterval);
                heartInterval = null;
            }
        });
    }, { threshold: 0.2 });

    if (footer) footerObserver.observe(footer);

});
