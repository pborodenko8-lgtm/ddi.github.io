function showPhone() {
    alert("наш телефон: блаблабла");
}

function showEmail() {
    alert("наша пошта: бебебе@gmail.com");
}

function showTelegram() {
    alert("наш Telegram: @блаблабла");
}

function showDate() {
    let today = new Date();
    let dateString = today.toLocaleDateString("uk-UA");
    alert("Сьогоднішня дата: " + dateString + ". Гарного та спокійного дня!");
}

let sleepForm = document.getElementById("sleepForm");

if (sleepForm) {
    sleepForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("userName").value;
        let age = document.getElementById("userAge").value;
        let course = document.getElementById("courseName").value;
        let pace = document.querySelector('input[name="coursePace"]:checked').value;
        let isConfirmed = document.getElementById("confirmCourse").checked;

        let resultBlock = document.getElementById("formResult");
        resultBlock.innerHTML = "";

        let message = document.createElement("div");
        message.style.marginTop = "20px";
        message.style.padding = "15px";
        message.style.borderRadius = "18px";
        message.style.maxWidth = "480px";
        message.style.fontSize = "16px";
        message.style.boxSizing = "border-box";
        message.style.overflowWrap = "break-word";

        if (!isConfirmed) {
            message.textContent = "⚠️ помилка: будь ласка, поставте прапорець підтвердження запису на курс";
            message.style.backgroundColor = "#3d1414";
            message.style.border = "2px solid #ff6b6b";
            message.style.color = "#ffb3b3";
        } else {
            message.textContent = "🌙 вітаю, " + name + " (вік: " + age + ")! " +
                                  "ви успішно зареєстровані на курс «" + course +
                                  "» (" + pace + "). бажаю спокійного сну)";
            message.style.backgroundColor = "#26380a";
            message.style.border = "2px solid #9acd32";
            message.style.color = "#b5e655";
        }

        resultBlock.appendChild(message);
    });
}

let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        let formspreeUrl = "https://formspree.io/f/mwlbebez";

        let name = document.getElementById("senderName").value.trim();
        let email = document.getElementById("senderEmail").value.trim();
        let messageText = document.getElementById("senderMessage").value.trim();
        let statusBox = document.getElementById("formStatus");

        statusBox.innerHTML = "";

        let infoMessage = document.createElement("div");
        infoMessage.style.marginTop = "20px";
        infoMessage.style.padding = "15px";
        infoMessage.style.borderRadius = "18px";
        infoMessage.style.maxWidth = "480px";
        infoMessage.style.fontSize = "16px";
        infoMessage.style.boxSizing = "border-box";
        infoMessage.style.overflowWrap = "break-word";

        function showError(text) {
            infoMessage.textContent = "⚠️ " + text;
            infoMessage.style.backgroundColor = "#3d1414";
            infoMessage.style.border = "2px solid #ff6b6b";
            infoMessage.style.color = "#ffb3b3";
            statusBox.appendChild(infoMessage);
        }

        if (name === "" || email === "" || messageText === "") {
            showError("Будь ласка, заповніть усі обов'язкові поля!");
            return;
        }

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showError("Введіть коректну електронну пошту (наприклад, name@gmail.com)!");
            return;
        }

        try {
            let response = await fetch(formspreeUrl, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                infoMessage.textContent = "✅ Дякуємо, " + name + "! Ваше повідомлення успішно надіслано.";
                infoMessage.style.backgroundColor = "#26380a";
                infoMessage.style.border = "2px solid #9acd32";
                infoMessage.style.color = "#b5e655";
                statusBox.appendChild(infoMessage);

                contactForm.reset();
            } else {
                showError("Не вдалося надіслати форму. Перевірте посилання Formspree.");
            }
        } catch (error) {
            showError("Помилка з'єднання з сервером. Спробуйте пізніше.");
        }
    });
}

// Плаваюча кнопка «Вгору»
(function initScrollTopEarly() {
    const BTN_ID = "floatingScrollTopBtn";
    const STYLE_ID = "floatingScrollTopStyle";

    function getScrollTop() {
        return Math.max(
            window.scrollY || 0,
            window.pageYOffset || 0,
            document.documentElement ? document.documentElement.scrollTop : 0,
            document.body ? document.body.scrollTop : 0
        );
    }

    function goTop() {
        try {
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (err) {
            window.scrollTo(0, 0);
        }
        if (document.documentElement) document.documentElement.scrollTop = 0;
        if (document.body) document.body.scrollTop = 0;
    }

    function createBtn() {
        if (!document.body) return;

        if (!document.getElementById(STYLE_ID) && document.head) {
            const style = document.createElement("style");
            style.id = STYLE_ID;
            style.textContent = `
                html { scroll-behavior: smooth; }
                #${BTN_ID} {
                    position: fixed !important;
                    right: 20px !important;
                    bottom: 20px !important;
                    z-index: 99999 !important;
                    cursor: pointer !important;
                    box-sizing: border-box !important;
                    background: rgba(14, 31, 24, 0.95) !important;
                    border: 1px solid rgba(196, 226, 206, 0.45) !important;
                    color: #e6f4ea !important;
                    border-radius: 999px !important;
                    padding: 10px 16px !important;
                    font-family: inherit !important;
                    font-size: 0.85rem !important;
                    font-weight: 600 !important;
                    display: inline-flex !important;
                    align-items: center !important;
                    gap: 6px !important;
                    box-shadow: 0 12px 26px rgba(0, 0, 0, 0.45) !important;
                    opacity: 0;
                    pointer-events: none;
                    transform: translateY(8px);
                    transition: opacity 0.3s ease, transform 0.3s ease, background-color 0.3s ease, color 0.3s ease;
                }
                #${BTN_ID}.is-visible {
                    opacity: 1 !important;
                    pointer-events: auto !important;
                    transform: translateY(0) !important;
                }
                #${BTN_ID}:hover {
                    background: linear-gradient(135deg, #f3e29a, #b8dec6) !important;
                    color: #0e1e17 !important;
                    border-color: #fff6c9 !important;
                }
                body.ny-mode-active #${BTN_ID} {
                    background: linear-gradient(135deg, #163124, #204231) !important;
                    border-color: rgba(243, 226, 154, 0.72) !important;
                    color: #fff3bd !important;
                    box-shadow: 0 10px 26px rgba(243, 226, 154, 0.2) !important;
                }
                @media (max-width: 768px) {
                    #${BTN_ID} {
                        right: 14px !important;
                        bottom: 16px !important;
                        padding: 9px 14px !important;
                        font-size: 0.8rem !important;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        let btn = document.getElementById(BTN_ID);
        if (!btn) {
            btn = document.createElement("button");
            btn.type = "button";
            btn.id = BTN_ID;
            btn.setAttribute("aria-label", "Прокрутити вгору");
            btn.textContent = "↑ Вгору";
            btn.addEventListener("click", goTop);
            document.body.appendChild(btn);
        }

        const checkScroll = () => {
            btn.classList.toggle("is-visible", getScrollTop() > 80);
        };

        checkScroll();
        window.addEventListener("scroll", checkScroll, { passive: true });
        document.addEventListener("scroll", checkScroll, { passive: true, capture: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", createBtn);
    } else {
        createBtn();
    }
})();

// Північний ліс, м'які боке-вогники та зимовий вайб
(function initNordicWinterForestVibe() {
    const STORAGE_KEY = "nyModeEnabled";
    const STYLE_ID = "nordicForestWinterStyle";
    let memoryMode = null;

    function readSavedMode() {
        try {
            return localStorage.getItem(STORAGE_KEY) === "1";
        } catch (e) {
            return Boolean(memoryMode);
        }
    }

    function writeSavedMode(enabled) {
        memoryMode = enabled;
        try {
            localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
        } catch (e) {
            // ігноруємо, якщо сховище недоступне
        }
    }

    const css = `
        *, *::before, *::after {
            box-sizing: border-box;
        }

        body {
            background-color: #091611;
            background-image:
                radial-gradient(circle at 14% 12%, rgba(184, 222, 198, 0.08), transparent 36%),
                radial-gradient(circle at 86% 16%, rgba(243, 226, 154, 0.07), transparent 40%),
                linear-gradient(180deg, #0a1913 0%, #0e2219 55%, #07120d 100%);
            color: #e9f5ee;
            transition: background-color 0.55s ease, color 0.45s ease;
        }

        /* Усі плашки, чіпи, бейджі та кнопки — просто з м'яким закругленням */
        .tag-pill,
        .step-badge,
        .capsule-num,
        .owl-score-pill,
        .ny-banner-pill,
        .mood-chip,
        .btn-pill,
        button.btn,
        .sos-sit-btn,
        .sos-mini-btn,
        .ny-toggle-btn,
        .filter-btn,
        .timer-btn {
            border-radius: 999px !important;
        }

        .section-block,
        .sos-spotlight-section,
        .forest-portal,
        .theory-card,
        .capsule-card,
        .sos-box-card,
        .owl-game-card,
        .zigzag-row,
        .pillow-message-card,
        .day-record-card,
        .podcast-card,
        .breath-card,
        .contact-card,
        .about-card,
        .todo-box,
        .form-card {
            border-radius: 24px !important;
            border-color: rgba(184, 222, 198, 0.28) !important;
            transition:
                background-color 0.45s ease,
                border-color 0.45s ease,
                box-shadow 0.45s ease;
        }

        .ny-toggle-btn {
            cursor: pointer;
            padding: 6px 14px;
            font-family: inherit;
            font-size: 0.78rem;
            font-weight: 700;
            border: 1px solid rgba(243, 226, 154, 0.55);
            background: rgba(15, 34, 25, 0.92);
            color: #f3e29a;
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }

        .ny-toggle-btn.is-floating {
            position: fixed;
            top: 14px;
            right: 16px;
            z-index: 99990;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
        }

        .ny-toggle-btn.is-active {
            background: linear-gradient(135deg, #f3e29a, #b8dec6);
            color: #0d1d16;
            border-color: #fff8d6;
            box-shadow: 0 0 16px rgba(243, 226, 154, 0.32);
        }

        body.ny-mode-active {
            background-color: #08150f !important;
            background-image:
                radial-gradient(circle at 18% 12%, rgba(243, 226, 154, 0.16), transparent 38%),
                radial-gradient(circle at 82% 16%, rgba(184, 222, 198, 0.15), transparent 42%),
                linear-gradient(180deg, #0b1d15 0%, #10261c 55%, #07120d 100%) !important;
            color: #eef9f2 !important;
        }

        body.ny-mode-active nav,
        body.ny-mode-active header,
        body.ny-mode-active section,
        body.ny-mode-active article,
        body.ny-mode-active footer {
            border-color: rgba(243, 226, 154, 0.24);
        }

        body.ny-mode-active .main-nav {
            background: rgba(9, 23, 17, 0.95) !important;
            border-bottom: 1px solid rgba(243, 226, 154, 0.34) !important;
            border-radius: 0 0 22px 22px !important;
        }

        body.ny-mode-active .main-nav a {
            color: #e0f3e7 !important;
        }

        body.ny-mode-active .main-nav a:hover,
        body.ny-mode-active .main-nav a.active {
            background: rgba(243, 226, 154, 0.16) !important;
            color: #f6e79c !important;
        }

        body.ny-mode-active .top-header {
            background: linear-gradient(145deg, rgba(15, 37, 27, 0.96), rgba(8, 20, 15, 0.97)) !important;
            border-bottom: 1px solid rgba(243, 226, 154, 0.32) !important;
            border-radius: 0 0 28px 28px !important;
        }

        body.ny-mode-active h1,
        body.ny-mode-active h2,
        body.ny-mode-active h3,
        body.ny-mode-active .sos-main-title,
        body.ny-mode-active .sos-situation-heading {
            color: #f6e79c !important;
        }

        body.ny-mode-active .tag-pill,
        body.ny-mode-active .step-badge,
        body.ny-mode-active .capsule-num,
        body.ny-mode-active .owl-score-pill,
        body.ny-mode-active .mood-chip {
            background: rgba(243, 226, 154, 0.12) !important;
            border-color: rgba(243, 226, 154, 0.45) !important;
            color: #f6e79c !important;
        }

        body.ny-mode-active .btn-outline,
        body.ny-mode-active .sos-sit-btn,
        body.ny-mode-active .sos-mini-btn,
        body.ny-mode-active .filter-btn,
        body.ny-mode-active .timer-btn {
            background: rgba(14, 33, 24, 0.9) !important;
            color: #eef9f2 !important;
            border-color: rgba(243, 226, 154, 0.42) !important;
        }

        body.ny-mode-active .btn-solid,
        body.ny-mode-active button.btn,
        body.ny-mode-active .sos-sit-btn.active,
        body.ny-mode-active .sos-mini-btn.primary,
        body.ny-mode-active .filter-btn.active,
        body.ny-mode-active .timer-btn.active,
        body.ny-mode-active .mood-chip.active {
            background: linear-gradient(135deg, #f6e79c, #b8dec6) !important;
            color: #0d1d16 !important;
            border-color: #fff8d1 !important;
            box-shadow: 0 6px 18px rgba(243, 226, 154, 0.24) !important;
            font-weight: 700;
        }

        body.ny-mode-active .section-block,
        body.ny-mode-active .sos-spotlight-section,
        body.ny-mode-active .forest-portal,
        body.ny-mode-active .theory-card,
        body.ny-mode-active .capsule-card,
        body.ny-mode-active .sos-box-card,
        body.ny-mode-active .owl-game-card,
        body.ny-mode-active .zigzag-row,
        body.ny-mode-active .pillow-message-card,
        body.ny-mode-active .day-record-card,
        body.ny-mode-active .podcast-card,
        body.ny-mode-active .breath-card,
        body.ny-mode-active .contact-card,
        body.ny-mode-active .about-card,
        body.ny-mode-active .todo-box,
        body.ny-mode-active .form-card {
            background: rgba(11, 27, 20, 0.92) !important;
            border-color: rgba(243, 226, 154, 0.32) !important;
            box-shadow: 0 14px 32px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(243, 226, 154, 0.14) !important;
        }

        body.ny-mode-active .site-footer {
            background: rgba(8, 19, 14, 0.95) !important;
            border-top: 1px solid rgba(243, 226, 154, 0.28) !important;
            border-radius: 24px 24px 0 0 !important;
            color: #dcefd6 !important;
        }

        /* М'які боке-вогники без намальованого дроту */
        #ny-bokeh-layer {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            height: 120px;
            pointer-events: none;
            z-index: 880;
            opacity: 0;
            overflow: hidden;
            transition: opacity 0.65s ease;
        }

        body.ny-mode-active #ny-bokeh-layer {
            opacity: 1;
        }

        .ny-bokeh-dot {
            position: absolute;
            border-radius: 999px;
            filter: blur(1px);
            animation: nyBokehPulse 4.8s ease-in-out infinite;
        }

        .ny-bokeh-dot:nth-child(2n) { animation-delay: -1.6s; }
        .ny-bokeh-dot:nth-child(3n) { animation-delay: -3.2s; }

        @keyframes nyBokehPulse {
            0%, 100% { opacity: 0.22; transform: scale(0.92); }
            50% { opacity: 0.85; transform: scale(1.08); }
        }

        #ny-snow-layer {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 890;
            overflow: hidden;
            opacity: 0;
            transition: opacity 0.7s ease;
        }

        body.ny-mode-active #ny-snow-layer {
            opacity: 1;
        }

        .ny-snowflake {
            position: absolute;
            top: -12px;
            border-radius: 999px;
            background: rgba(244, 255, 248, 0.85);
            box-shadow: 0 0 6px rgba(243, 226, 154, 0.35);
            animation-name: nySoftSnowDrift;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
        }

        @keyframes nySoftSnowDrift {
            0% {
                transform: translate3d(0, -12px, 0);
                opacity: 0;
            }
            20% { opacity: 0.8; }
            80% { opacity: 0.65; }
            100% {
                transform: translate3d(18px, 104vh, 0);
                opacity: 0;
            }
        }

        #ny-winter-scenery {
            position: fixed;
            left: 0;
            right: 0;
            bottom: 0;
            height: 142px;
            pointer-events: none;
            z-index: 882;
            opacity: 0;
            transform: translateY(16px);
            transition: opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        }

        body.ny-mode-active #ny-winter-scenery {
            opacity: 0.98;
            transform: translateY(0);
        }

        .ny-cozy-glow {
            animation: nyWarmGlowPulse 4.6s ease-in-out infinite;
        }

        @keyframes nyWarmGlowPulse {
            0%, 100% { opacity: 0.55; }
            50% { opacity: 1; }
        }

        @media (max-width: 768px) {
            #ny-bokeh-layer { height: 90px; }
            #ny-winter-scenery { height: 108px; }
            .ny-toggle-btn.is-floating {
                top: 10px;
                right: 10px;
                font-size: 0.74rem;
                padding: 5px 11px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .ny-snowflake,
            .ny-bokeh-dot,
            .ny-cozy-glow { animation: none; }
        }
    `;

    function ensureStyle() {
        if (!document.head) return;
        const old = document.getElementById(STYLE_ID);
        if (old) old.remove();
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = css;
        document.head.appendChild(style);
    }

    function ensureBokeh() {
        if (!document.body || document.getElementById("ny-bokeh-layer")) return;
        const layer = document.createElement("div");
        layer.id = "ny-bokeh-layer";
        layer.setAttribute("aria-hidden", "true");

        const dots = [
            { left: "4%", top: "14px", size: "10px", color: "rgba(246, 231, 156, 0.75)" },
            { left: "9%", top: "36px", size: "7px", color: "rgba(184, 222, 198, 0.65)" },
            { left: "16%", top: "18px", size: "12px", color: "rgba(255, 217, 150, 0.6)" },
            { left: "24%", top: "42px", size: "8px", color: "rgba(246, 231, 156, 0.55)" },
            { left: "76%", top: "40px", size: "8px", color: "rgba(184, 222, 198, 0.6)" },
            { left: "84%", top: "18px", size: "12px", color: "rgba(255, 217, 150, 0.65)" },
            { left: "91%", top: "36px", size: "7px", color: "rgba(246, 231, 156, 0.7)" },
            { left: "96%", top: "14px", size: "10px", color: "rgba(184, 222, 198, 0.75)" }
        ];

        dots.forEach((d) => {
            const dot = document.createElement("span");
            dot.className = "ny-bokeh-dot";
            dot.style.left = d.left;
            dot.style.top = d.top;
            dot.style.width = d.size;
            dot.style.height = d.size;
            dot.style.background = `radial-gradient(circle, ${d.color} 0%, transparent 72%)`;
            dot.style.boxShadow = `0 0 12px ${d.color}`;
            layer.appendChild(dot);
        });

        document.body.appendChild(layer);
    }

    function ensureSnow() {
        if (!document.body) return;
        let snowLayer = document.getElementById("ny-snow-layer");
        if (!snowLayer) {
            snowLayer = document.createElement("div");
            snowLayer.id = "ny-snow-layer";
            snowLayer.setAttribute("aria-hidden", "true");
            document.body.appendChild(snowLayer);
        }

        if (snowLayer.children.length === 0) {
            for (let i = 0; i < 26; i++) {
                const flake = document.createElement("span");
                flake.className = "ny-snowflake";
                const size = 2.4 + Math.random() * 3.5;
                flake.style.width = `${size}px`;
                flake.style.height = `${size}px`;
                flake.style.left = `${Math.random() * 100}%`;
                flake.style.animationDuration = `${14 + Math.random() * 11}s`;
                flake.style.animationDelay = `${-Math.random() * 16}s`;
                snowLayer.appendChild(flake);
            }
        }
    }

    function ensureScenery() {
        if (!document.body || document.getElementById("ny-winter-scenery")) return;

        const scenery = document.createElement("div");
        scenery.id = "ny-winter-scenery";
        scenery.setAttribute("aria-hidden", "true");
        scenery.innerHTML = `
            <svg viewBox="0 0 1200 142" width="100%" height="100%" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="nySnowDriftGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#f6fef9" stop-opacity="0.96" />
                        <stop offset="100%" stop-color="#c3e6d2" stop-opacity="0.99" />
                    </linearGradient>
                    <linearGradient id="nyPineBackGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#173829" stop-opacity="0.9" />
                        <stop offset="100%" stop-color="#0a1812" stop-opacity="0.95" />
                    </linearGradient>
                    <linearGradient id="nyPineFrontGradA" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#2c5e47" />
                        <stop offset="100%" stop-color="#10251b" />
                    </linearGradient>
                    <linearGradient id="nyPineFrontGradB" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#1f4634" />
                        <stop offset="100%" stop-color="#0b1a13" />
                    </linearGradient>
                    <radialGradient id="nyWarmLanternGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stop-color="#fff1ad" stop-opacity="0.82" />
                        <stop offset="100%" stop-color="#f6e79c" stop-opacity="0" />
                    </radialGradient>
                </defs>

                <path d="
                    M0 105 L0 74 L24 52 L48 76 L76 44 L106 78 L136 56 L166 80
                    L205 50 L238 82 L274 58 L312 85 L360 64 L415 88 L475 62
                    L535 88 L600 66 L665 88 L725 60 L785 86 L840 62 L895 85
                    L940 55 L978 82 L1018 48 L1054 78 L1092 52 L1128 76 L1164 46 L1200 72 L1200 105 Z
                " fill="url(#nyPineBackGrad)" />

                <path d="M0 98 Q 300 84, 600 96 T 1200 92 L 1200 142 L 0 142 Z" fill="rgba(184, 222, 198, 0.22)" />

                <g>
                    <rect x="48" y="98" width="6" height="18" rx="3" fill="#2a1c11" />
                    <path d="M51 24 L24 62 L37 62 L18 99 L84 99 L65 62 L78 62 Z" fill="url(#nyPineFrontGradA)" />
                    <path d="M51 24 L37 44 Q 51 40 65 44 Z" fill="#f5fcf7" />
                    <path d="M51 48 L30 73 Q 51 68 72 73 Z" fill="#f5fcf7" />
                    <circle cx="41" cy="59" r="2.3" fill="#f6e79c" class="ny-cozy-glow" />
                    <circle cx="62" cy="79" r="2.3" fill="#ffd996" class="ny-cozy-glow" />
                    <circle cx="47" cy="88" r="1.9" fill="#d8f3dc" class="ny-cozy-glow" />

                    <rect x="122" y="102" width="5" height="14" rx="2.5" fill="#2a1c11" />
                    <path d="M124.5 42 L103 70 L113 70 L98 102 L151 102 L136 70 L146 70 Z" fill="url(#nyPineFrontGradB)" />
                    <path d="M124.5 42 L114 57 Q 124.5 54 135 57 Z" fill="#f5fcf7" />
                    <path d="M124.5 61 L108 82 Q 124.5 77 141 82 Z" fill="#f5fcf7" />
                    <circle cx="118" cy="77" r="2" fill="#f6e79c" class="ny-cozy-glow" />

                    <path d="M196 108 Q 208 86 226 68" fill="none" stroke="rgba(216, 243, 220, 0.72)" stroke-width="1.4" stroke-linecap="round" />
                    <path d="M204 92 Q 195 88 193 95 Q 200 96 204 92 Z" fill="rgba(184, 222, 198, 0.7)" />
                    <path d="M214 79 Q 223 76 223 84 Q 217 84 214 79 Z" fill="rgba(184, 222, 198, 0.7)" />
                    <circle cx="212" cy="83" r="2.1" fill="#f6e79c" />
                    <circle cx="226" cy="68" r="2.6" fill="#fff2b2" class="ny-cozy-glow" />
                </g>

                <g>
                    <path d="M1004 108 Q 992 86 974 68" fill="none" stroke="rgba(216, 243, 220, 0.72)" stroke-width="1.4" stroke-linecap="round" />
                    <path d="M996 92 Q 1005 88 1007 95 Q 1000 96 996 92 Z" fill="rgba(184, 222, 198, 0.7)" />
                    <path d="M986 79 Q 977 76 977 84 Q 983 84 986 79 Z" fill="rgba(184, 222, 198, 0.7)" />
                    <circle cx="988" cy="83" r="2.1" fill="#f6e79c" />
                    <circle cx="974" cy="68" r="2.6" fill="#fff2b2" class="ny-cozy-glow" />

                    <rect x="1075" y="102" width="5" height="14" rx="2.5" fill="#2a1c11" />
                    <path d="M1077.5 40 L1055 69 L1065 69 L1050 102 L1105 102 L1090 69 L1100 69 Z" fill="url(#nyPineFrontGradB)" />
                    <path d="M1077.5 40 L1067 56 Q 1077.5 53 1088 56 Z" fill="#f5fcf7" />
                    <path d="M1077.5 60 L1060 81 Q 1077.5 76 1095 81 Z" fill="#f5fcf7" />
                    <circle cx="1084" cy="77" r="2" fill="#f6e79c" class="ny-cozy-glow" />

                    <rect x="1148" y="98" width="6" height="18" rx="3" fill="#2a1c11" />
                    <path d="M1151 22 L1124 61 L1137 61 L1118 99 L1184 99 L1165 61 L1178 61 Z" fill="url(#nyPineFrontGradA)" />
                    <path d="M1151 22 L1137 43 Q 1151 39 1165 43 Z" fill="#f5fcf7" />
                    <path d="M1151 47 L1130 72 Q 1151 67 1172 72 Z" fill="#f5fcf7" />
                    <circle cx="1141" cy="59" r="2.3" fill="#f6e79c" class="ny-cozy-glow" />
                    <circle cx="1162" cy="79" r="2.3" fill="#ffd996" class="ny-cozy-glow" />
                    <circle cx="1153" cy="88" r="1.9" fill="#d8f3dc" class="ny-cozy-glow" />
                </g>

                <path d="M0 106 Q 240 90, 480 108 T 960 104 T 1200 106 L 1200 142 L 0 142 Z" fill="url(#nySnowDriftGrad)" />

                <circle cx="600" cy="116" r="44" fill="url(#nyWarmLanternGlow)" class="ny-cozy-glow" />
                <polygon points="600,108 602.4,114 608.5,116.2 602.4,118.4 600,124.5 597.6,118.4 591.5,116.2 597.6,114" fill="#fff5bd" class="ny-cozy-glow" />
                <circle cx="566" cy="114" r="2" fill="#f6e79c" class="ny-cozy-glow" />
                <circle cx="635" cy="113" r="2" fill="#ffd996" class="ny-cozy-glow" />

                <g transform="translate(335, 75)">
                    <circle cx="0" cy="28" r="13.5" fill="#f7fef9" stroke="#b7e4c7" stroke-width="1.3" />
                    <circle cx="0" cy="10.5" r="9.5" fill="#f7fef9" stroke="#b7e4c7" stroke-width="1.3" />
                    <circle cx="0" cy="-3.5" r="6.6" fill="#f7fef9" stroke="#b7e4c7" stroke-width="1.3" />
                    <circle cx="-2.2" cy="-4.5" r="1.15" fill="#0d1f16" />
                    <circle cx="2.2" cy="-4.5" r="1.15" fill="#0d1f16" />
                    <circle cx="-3.6" cy="-2.2" r="1.3" fill="#f7b2b7" opacity="0.7" />
                    <circle cx="3.6" cy="-2.2" r="1.3" fill="#f7b2b7" opacity="0.7" />
                    <polygon points="0.8,-2.2 6.6,-0.5 0.8,1.2" fill="#e8b248" />
                    <path d="M-7.5 3 Q 0 6.5 7.5 3" fill="none" stroke="#e07a5f" stroke-width="3.2" stroke-linecap="round" />
                    <path d="M5 4.5 L8.5 11.5" fill="none" stroke="#e07a5f" stroke-width="2.6" stroke-linecap="round" />
                    <rect x="-5" y="-12" width="10" height="4.6" rx="2" fill="#1b3c2c" />
                    <line x1="-8.5" y1="-12" x2="8.5" y2="-12" stroke="#f6e79c" stroke-width="1.6" stroke-linecap="round" />
                </g>

                <g transform="translate(855, 77)">
                    <circle cx="0" cy="26" r="12.5" fill="#f7fef9" stroke="#b7e4c7" stroke-width="1.3" />
                    <circle cx="0" cy="9.5" r="8.8" fill="#f7fef9" stroke="#b7e4c7" stroke-width="1.3" />
                    <circle cx="0" cy="-3.5" r="6.2" fill="#f7fef9" stroke="#b7e4c7" stroke-width="1.3" />
                    <circle cx="-2" cy="-4.5" r="1.1" fill="#0d1f16" />
                    <circle cx="2" cy="-4.5" r="1.1" fill="#0d1f16" />
                    <circle cx="-3.4" cy="-2.2" r="1.2" fill="#f7b2b7" opacity="0.7" />
                    <circle cx="3.4" cy="-2.2" r="1.2" fill="#f7b2b7" opacity="0.7" />
                    <polygon points="0.8,-2.2 6.2,-0.5 0.8,1.2" fill="#e8b248" />
                    <path d="M-7 2.5 Q 0 5.8 7 2.5" fill="none" stroke="#74c69d" stroke-width="3" stroke-linecap="round" />
                    <path d="M-5.5 4 L-8.5 10.5" fill="none" stroke="#74c69d" stroke-width="2.4" stroke-linecap="round" />
                    <circle cx="0" cy="9.5" r="1.25" fill="#1b3c2c" />
                    <circle cx="0" cy="15.5" r="1.25" fill="#1b3c2c" />
                </g>
            </svg>
        `;
        document.body.appendChild(scenery);
    }

    function applyNewYear(enabled) {
        if (!document.body) return;
        writeSavedMode(enabled);
        document.body.classList.toggle("ny-mode-active", enabled);

        if (enabled) {
            ensureBokeh();
            ensureSnow();
            ensureScenery();
        }

        const btn = document.getElementById("nyModeToggleBtn");
        if (btn) {
            btn.classList.toggle("is-active", enabled);
            btn.setAttribute("aria-pressed", enabled ? "true" : "false");
            btn.textContent = enabled ? "Новий рік: увімк." : "Новий рік: вимк.";
        }
    }

    function mountToggle() {
        if (!document.body) return;
        ensureStyle();

        let btn = document.getElementById("nyModeToggleBtn");
        const nav = document.querySelector("nav.main-nav") || document.querySelector("nav");

        if (!btn) {
            btn = document.createElement("button");
            btn.type = "button";
            btn.id = "nyModeToggleBtn";
            btn.className = "ny-toggle-btn";
            btn.addEventListener("click", () => {
                const current = readSavedMode();
                applyNewYear(!current);
            });

            if (nav) {
                nav.appendChild(btn);
            } else {
                btn.classList.add("is-floating");
                document.body.appendChild(btn);
            }
        }

        applyNewYear(readSavedMode());
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountToggle);
    } else {
        mountToggle();
    }

    window.addEventListener("load", mountToggle);

    window.addEventListener("storage", (e) => {
        if (e.key === STORAGE_KEY) {
            applyNewYear(e.newValue === "1");
        }
    });
})();

// Гра з совою над деревами
            let owlRunning = false;
            let owlScore = 0;
            let owlBest = 0;
            let owlX = 66;
            let owlY = 125;
            let owlVy = 0;
            let treeX = 360;
            let treeH = 36;
            let animId = null;

            function getOwlGroundY(canvas) {
                const h = canvas ? (canvas.clientHeight || 180) : 180;
                return h - 38;
            }

            function drawOwl(ctx, x, y, vy) {
                ctx.save();
                ctx.translate(x, y);
                const tilt = Math.max(-0.22, Math.min(0.22, vy * 0.025));
                ctx.rotate(tilt);

                // Вушка-пір'їнки
                ctx.fillStyle = "#e8cf78";
                ctx.beginPath();
                ctx.moveTo(-9, -8);
                ctx.lineTo(-12, -17);
                ctx.lineTo(-3, -11);
                ctx.closePath();
                ctx.fill();

                ctx.beginPath();
                ctx.moveTo(9, -8);
                ctx.lineTo(12, -17);
                ctx.lineTo(3, -11);
                ctx.closePath();
                ctx.fill();

                // Тулуб сови
                ctx.fillStyle = "#f3e29a";
                ctx.beginPath();
                ctx.ellipse(0, 1, 13, 15, 0, 0, Math.PI * 2);
                ctx.fill();

                // Світліший животик
                ctx.fillStyle = "#fff7cf";
                ctx.beginPath();
                ctx.ellipse(0, 5, 8, 8.5, 0, 0, Math.PI * 2);
                ctx.fill();

                // Крила
                ctx.fillStyle = "#d6b85c";
                ctx.beginPath();
                ctx.ellipse(-12, 2, 4.5, 9, 0.25, 0, Math.PI * 2);
                ctx.ellipse(12, 2, 4.5, 9, -0.25, 0, Math.PI * 2);
                ctx.fill();

                // Очі
                ctx.fillStyle = "#0b1a13";
                ctx.beginPath();
                ctx.arc(-4.8, -3.5, 3.6, 0, Math.PI * 2);
                ctx.arc(4.8, -3.5, 3.6, 0, Math.PI * 2);
                ctx.fill();

                // Бліки в очах
                ctx.fillStyle = "#ffffff";
                ctx.beginPath();
                ctx.arc(-3.8, -4.5, 1.2, 0, Math.PI * 2);
                ctx.arc(5.8, -4.5, 1.2, 0, Math.PI * 2);
                ctx.fill();

                // Дзьоб
                ctx.fillStyle = "#e08a3c";
                ctx.beginPath();
                ctx.moveTo(-2.5, -0.5);
                ctx.lineTo(2.5, -0.5);
                ctx.lineTo(0, 4.2);
                ctx.closePath();
                ctx.fill();

                ctx.restore();
            }

            function drawOwlScene() {
                const canvas = document.getElementById("owlForestCanvas");
                if (!canvas) return;
                const ctx = canvas.getContext("2d");
                const w = canvas.width = canvas.clientWidth || 380;
                const h = canvas.height = canvas.clientHeight || 180;
                const groundY = getOwlGroundY(canvas);

                if (!owlRunning && owlY > groundY) {
                    owlY = groundY;
                }

                ctx.clearRect(0, 0, w, h);
                ctx.fillStyle = "#091610";
                ctx.fillRect(0, 0, w, h);

                // Зірочки на фоні
                ctx.fillStyle = "rgba(246, 231, 156, 0.55)";
                ctx.beginPath();
                ctx.arc(w * 0.22, 28, 1.6, 0, Math.PI * 2);
                ctx.arc(w * 0.54, 20, 1.3, 0, Math.PI * 2);
                ctx.arc(w * 0.82, 34, 1.8, 0, Math.PI * 2);
                ctx.fill();

                // Сніжна смуга внизу
                ctx.fillStyle = "#173627";
                ctx.fillRect(0, h - 22, w, 22);
                ctx.fillStyle = "#b8dec6";
                ctx.fillRect(0, h - 23, w, 2);

                // Ялинка-перешкода
                const baseY = h - 22;
                ctx.fillStyle = "#2d634a";
                ctx.beginPath();
                ctx.moveTo(treeX, baseY);
                ctx.lineTo(treeX + 15, baseY - treeH);
                ctx.lineTo(treeX + 30, baseY);
                ctx.closePath();
                ctx.fill();

                ctx.fillStyle = "#e8f7ee";
                ctx.beginPath();
                ctx.moveTo(treeX + 15, baseY - treeH);
                ctx.lineTo(treeX + 9, baseY - treeH + 10);
                ctx.lineTo(treeX + 21, baseY - treeH + 10);
                ctx.closePath();
                ctx.fill();

                drawOwl(ctx, owlX, owlY, owlVy);
            }

            function stepOwl() {
                if (!owlRunning) return;
                const canvas = document.getElementById("owlForestCanvas");
                if (!canvas) return;
                const w = canvas.clientWidth || 380;
                const h = canvas.clientHeight || 180;
                const groundY = getOwlGroundY(canvas);

                owlVy += 0.36;
                owlY += owlVy;

                if (owlY >= groundY) {
                    owlY = groundY;
                    owlVy = 0;
                }

                treeX -= 3.2;
                if (treeX < -35) {
                    treeX = w + 25;
                    treeH = 24 + Math.floor(Math.random() * 20);
                    owlScore += 1;
                    if (owlScore > owlBest) owlBest = owlScore;
                    const scoreEl = document.getElementById("owlGameScore");
                    if (scoreEl) scoreEl.textContent = `Очки: ${owlScore} • Рекорд: ${owlBest}`;
                }

                const baseY = h - 22;
                const hitX = treeX + 26 > owlX - 8 && treeX + 4 < owlX + 8;
                const hitY = owlY + 11 > baseY - treeH + 6;

                if (hitX && hitY) {
                    owlRunning = false;
                    const hint = document.getElementById("owlGameHint");
                    const mainBtn = document.getElementById("owlStartOrJumpBtn");
                    const restartBtn = document.getElementById("owlRestartBtn");
                    if (hint) hint.textContent = "Сова приземлилася. Натисни «Заново», щоб продовжити.";
                    if (mainBtn) mainBtn.style.display = "none";
                    if (restartBtn) restartBtn.style.display = "inline-block";
                    drawOwlScene();
                    return;
                }

                drawOwlScene();
                animId = requestAnimationFrame(stepOwl);
            }

            window.handleOwlPrimaryAction = function () {
                const canvas = document.getElementById("owlForestCanvas");
                const groundY = getOwlGroundY(canvas);
                const hint = document.getElementById("owlGameHint");
                const btn = document.getElementById("owlStartOrJumpBtn");

                if (!owlRunning) {
                    owlRunning = true;
                    owlY = groundY;
                    owlVy = -7.2;
                    if (hint) hint.textContent = "Клікай по полю або тисни «Стрибок» / Пробіл.";
                    if (btn) btn.textContent = "Стрибок";
                    cancelAnimationFrame(animId);
                    animId = requestAnimationFrame(stepOwl);
                } else if (owlY >= groundY - 12) {
                    owlVy = -7.4;
                }
            };

            window.handleOwlCanvasClick = function () {
                const restartBtn = document.getElementById("owlRestartBtn");
                if (!owlRunning && restartBtn && restartBtn.style.display !== "none") {
                    window.restartOwlGame();
                    return;
                }
                window.handleOwlPrimaryAction();
            };

            window.restartOwlGame = function () {
                const canvas = document.getElementById("owlForestCanvas");
                const w = canvas ? (canvas.clientWidth || 380) : 380;
                owlScore = 0;
                owlY = getOwlGroundY(canvas);
                owlVy = -6.8;
                treeX = w + 20;
                treeH = 28;
                owlRunning = true;

                const scoreEl = document.getElementById("owlGameScore");
                const mainBtn = document.getElementById("owlStartOrJumpBtn");
                const restartBtn = document.getElementById("owlRestartBtn");
                const hint = document.getElementById("owlGameHint");

                if (scoreEl) scoreEl.textContent = `Очки: 0 • Рекорд: ${owlBest}`;
                if (mainBtn) {
                    mainBtn.style.display = "inline-block";
                    mainBtn.textContent = "Стрибок";
                }
                if (restartBtn) restartBtn.style.display = "none";
                if (hint) hint.textContent = "Клікай по полю або тисни «Стрибок» / Пробіл.";

                cancelAnimationFrame(animId);
                animId = requestAnimationFrame(stepOwl);
            };

            document.addEventListener("keydown", function (e) {
                if (e.code === "Space" || e.code === "ArrowUp") {
                    const activeTag = document.activeElement && document.activeElement.tagName;
                    if (activeTag !== "INPUT" && activeTag !== "TEXTAREA") {
                        e.preventDefault();
                        const restartBtn = document.getElementById("owlRestartBtn");
                        if (!owlRunning && restartBtn && restartBtn.style.display !== "none") {
                            window.restartOwlGame();
                        } else {
                            window.handleOwlPrimaryAction();
                        }
                    }
                }
            });

            window.addEventListener("resize", function () {
                if (!owlRunning) {
                    owlY = getOwlGroundY(document.getElementById("owlForestCanvas"));
                    drawOwlScene();
                }
            });