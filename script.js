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
        message.style.borderRadius = "12px";
        message.style.maxWidth = "480px";
        message.style.fontSize = "16px";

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
        infoMessage.style.borderRadius = "12px";
        infoMessage.style.maxWidth = "480px";
        infoMessage.style.fontSize = "16px";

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
                    background: rgba(19, 31, 8, 0.96) !important;
                    border: 1.5px solid rgba(212, 255, 112, 0.75) !important;
                    color: #d4ff70 !important;
                    border-radius: 999px !important;
                    padding: 10px 16px !important;
                    font-family: inherit !important;
                    font-size: 0.85rem !important;
                    font-weight: 700 !important;
                    display: inline-flex !important;
                    align-items: center !important;
                    gap: 6px !important;
                    box-shadow: 0 12px 26px rgba(0, 0, 0, 0.45) !important;
                    opacity: 0;
                    pointer-events: none;
                    transform: translateY(10px);
                    transition: opacity 0.25s ease, transform 0.25s ease, background-color 0.25s ease, color 0.25s ease;
                }
                #${BTN_ID}.is-visible {
                    opacity: 1 !important;
                    pointer-events: auto !important;
                    transform: translateY(0) !important;
                }
                #${BTN_ID}:hover {
                    background: #9ACD32 !important;
                    color: #1a2408 !important;
                    border-color: #ffffff !important;
                }
                body.ny-mode-active #${BTN_ID} {
                    background: linear-gradient(135deg, #1b3416, #29491c) !important;
                    border-color: #f3e69b !important;
                    color: #fff5be !important;
                    box-shadow: 0 10px 26px rgba(243, 230, 155, 0.22) !important;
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

// Повне зимово-новорічне оформлення з перемикачем на всіх сторінках
(function initFullNewYearTheme() {
    const STORAGE_KEY = "nyModeEnabled";
    const STYLE_ID = "nyFullThemeStyle";

    const css = `
        .ny-toggle-btn {
            cursor: pointer;
            border-radius: 999px;
            padding: 6px 13px;
            font-family: inherit;
            font-size: 0.78rem;
            font-weight: 700;
            border: 1px solid rgba(212, 255, 112, 0.45);
            background: rgba(19, 31, 8, 0.88);
            color: #e8f5c8;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            transition: background-color 0.35s ease, color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }

        .ny-toggle-btn.is-active {
            background: linear-gradient(135deg, #d9f28c, #f5e598);
            color: #142107;
            border-color: #fff6c7;
            box-shadow: 0 0 14px rgba(245, 229, 152, 0.35);
        }

        /* Повна зміна оформлення при увімкненому новорічному режимі */
        body.ny-mode-active {
            background-color: #0c180c !important;
            background-image:
                radial-gradient(circle at 18% 12%, rgba(245, 229, 152, 0.12), transparent 36%),
                radial-gradient(circle at 82% 18%, rgba(166, 226, 178, 0.12), transparent 40%),
                linear-gradient(180deg, #0e1d10 0%, #132514 52%, #0b160c 100%) !important;
            color: #eef9e8 !important;
            transition: background 0.6s ease, color 0.45s ease;
        }

        body.ny-mode-active .main-nav {
            background: rgba(13, 26, 15, 0.92) !important;
            border-bottom: 1px solid rgba(245, 229, 152, 0.32) !important;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35) !important;
        }

        body.ny-mode-active .main-nav a {
            color: #dff2d8 !important;
            border-radius: 999px;
            transition: background-color 0.3s ease, color 0.3s ease;
        }

        body.ny-mode-active .main-nav a:hover,
        body.ny-mode-active .main-nav a.active {
            background: rgba(245, 229, 152, 0.18) !important;
            color: #fff3b8 !important;
        }

        body.ny-mode-active .top-header {
            background: linear-gradient(145deg, rgba(20, 41, 22, 0.95), rgba(12, 24, 15, 0.96)) !important;
            border-bottom: 1px solid rgba(245, 229, 152, 0.35) !important;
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
        body.ny-mode-active .owl-score-pill {
            background: rgba(245, 229, 152, 0.15) !important;
            border-color: rgba(245, 229, 152, 0.5) !important;
            color: #fff2b2 !important;
        }

        body.ny-mode-active .btn-pill,
        body.ny-mode-active button.btn,
        body.ny-mode-active .sos-sit-btn,
        body.ny-mode-active .sos-mini-btn,
        body.ny-mode-active .mood-chip {
            border-color: rgba(245, 229, 152, 0.55) !important;
            transition: all 0.3s ease;
        }

        body.ny-mode-active .btn-solid,
        body.ny-mode-active .sos-sit-btn.active,
        body.ny-mode-active .sos-mini-btn.primary,
        body.ny-mode-active .mood-chip.active {
            background: linear-gradient(135deg, #e7d47c, #b7df82) !important;
            color: #11200c !important;
            border-color: #fff7cf !important;
            font-weight: 700;
        }

        body.ny-mode-active .btn-outline,
        body.ny-mode-active .sos-sit-btn,
        body.ny-mode-active .sos-mini-btn,
        body.ny-mode-active .mood-chip {
            background: rgba(18, 36, 20, 0.85) !important;
            color: #eef9e8 !important;
        }

        body.ny-mode-active .btn-outline:hover,
        body.ny-mode-active .sos-sit-btn:hover,
        body.ny-mode-active .sos-mini-btn:hover,
        body.ny-mode-active .mood-chip:hover {
            background: rgba(245, 229, 152, 0.2) !important;
            color: #fff5be !important;
        }

        body.ny-mode-active .section-block,
        body.ny-mode-active .sos-spotlight-section,
        body.ny-mode-active .forest-portal,
        body.ny-mode-active .theory-card,
        body.ny-mode-active .capsule-card,
        body.ny-mode-active .sos-box-card,
        body.ny-mode-active .owl-game-card,
        body.ny-mode-active .zigzag-row {
            background: rgba(14, 29, 16, 0.9) !important;
            border-color: rgba(226, 245, 204, 0.42) !important;
            box-shadow: 0 14px 34px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 246, 199, 0.16) !important;
        }

        body.ny-mode-active a.inline-lime,
        body.ny-mode-active a.text-link,
        body.ny-mode-active .sos-steps-list a {
            color: #f6e79c !important;
        }

        body.ny-mode-active .site-footer {
            background: rgba(11, 22, 12, 0.94) !important;
            border-top: 1px solid rgba(245, 229, 152, 0.28) !important;
            color: #dcefd6 !important;
        }

        .ny-banner-pill {
            display: none;
            align-items: center;
            gap: 6px;
            padding: 4px 12px;
            border-radius: 999px;
            background: rgba(245, 229, 152, 0.18);
            border: 1px solid rgba(245, 229, 152, 0.65);
            color: #fff3b8;
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.04em;
        }

        body.ny-mode-active .ny-banner-pill {
            display: inline-flex;
        }

        /* М'яка гірлянда під навігацією */
        #ny-garland-layer {
            position: fixed;
            top: 44px;
            left: 0;
            right: 0;
            height: 28px;
            pointer-events: none;
            z-index: 880;
            opacity: 0;
            transition: opacity 0.65s ease;
        }

        body.ny-mode-active #ny-garland-layer {
            opacity: 0.9;
        }

        .ny-bulb {
            animation: nyGentleBulb 5s ease-in-out infinite;
        }

        .ny-bulb:nth-child(2n) {
            animation-delay: -1.8s;
        }

        .ny-bulb:nth-child(3n) {
            animation-delay: -3.4s;
        }

        @keyframes nyGentleBulb {
            0%, 100% { opacity: 0.42; }
            50% { opacity: 0.96; }
        }

        /* Лагідні сніжинки */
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
            top: -14px;
            border-radius: 999px;
            background: rgba(244, 255, 236, 0.78);
            box-shadow: 0 0 8px rgba(245, 229, 152, 0.35);
            animation-name: nySoftSnowDrift;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
        }

        @keyframes nySoftSnowDrift {
            0% {
                transform: translate3d(0, -14px, 0);
                opacity: 0;
            }
            20% {
                opacity: 0.75;
            }
            80% {
                opacity: 0.65;
            }
            100% {
                transform: translate3d(18px, 104vh, 0);
                opacity: 0;
            }
        }

        /* Ліс у снігу та сніговіки внизу */
        #ny-winter-scenery {
            position: fixed;
            left: 0;
            right: 0;
            bottom: 0;
            height: 92px;
            pointer-events: none;
            z-index: 882;
            opacity: 0;
            transform: translateY(14px);
            transition: opacity 0.7s ease, transform 0.7s ease;
        }

        body.ny-mode-active #ny-winter-scenery {
            opacity: 0.92;
            transform: translateY(0);
        }

        @media (max-width: 768px) {
            #ny-garland-layer { top: 40px; }
            #ny-winter-scenery { height: 72px; }
            .main-nav {
                display: flex;
                flex-wrap: nowrap;
                overflow-x: auto;
                -webkit-overflow-scrolling: touch;
                scrollbar-width: none;
                justify-content: flex-start;
                align-items: center;
                gap: 6px;
                padding: 8px 10px;
            }
            .main-nav::-webkit-scrollbar { display: none; }
            .main-nav a,
            .ny-toggle-btn {
                flex: 0 0 auto;
                font-size: 0.76rem;
                padding: 6px 10px;
                white-space: nowrap;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .ny-snowflake,
            .ny-bulb { animation: none; }
        }
    `;

    function ensureStyle() {
        if (!document.getElementById(STYLE_ID) && document.head) {
            const style = document.createElement("style");
            style.id = STYLE_ID;
            style.textContent = css;
            document.head.appendChild(style);
        }
    }

    function ensureGarland() {
        if (!document.body || document.getElementById("ny-garland-layer")) return;
        const wrap = document.createElement("div");
        wrap.id = "ny-garland-layer";
        wrap.setAttribute("aria-hidden", "true");

        const palette = ["#f6e79c", "#e8f8e2", "#b7df82", "#ffd996", "#c8f0c2", "#f6e79c"];
        let bulbs = "";
        for (let i = 0; i < 18; i++) {
            const x = 40 + i * 64;
            const y = 8 + Math.sin(i * 0.7) * 4;
            const fill = palette[i % palette.length];
            bulbs += `<circle class="ny-bulb" cx="${x}" cy="${y + 5}" r="3.6" fill="${fill}" />`;
        }

        wrap.innerHTML = `
            <svg viewBox="0 0 1200 28" width="100%" height="28" preserveAspectRatio="none">
                <path d="M0 6 Q 150 16, 300 7 T 600 8 T 900 7 T 1200 6" fill="none" stroke="rgba(232, 248, 226, 0.3)" stroke-width="1.2" />
                ${bulbs}
            </svg>
        `;
        document.body.appendChild(wrap);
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
            for (let i = 0; i < 22; i++) {
                const flake = document.createElement("span");
                flake.className = "ny-snowflake";
                const size = 2.5 + Math.random() * 3.2;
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
            <svg viewBox="0 0 1200 92" width="100%" height="100%" preserveAspectRatio="none">
                <path d="M0 70 Q 300 58, 600 68 T 1200 66 L 1200 92 L 0 92 Z" fill="rgba(232, 248, 226, 0.88)" />
                <polygon points="95,28 62,70 128,70" fill="#1e3e22" />
                <path d="M95 28 L80 47 L95 44 L110 47 Z" fill="#eef9e8" />
                <polygon points="205,36 176,70 234,70" fill="#17311b" />
                <path d="M205 36 L192 52 L205 49 L218 52 Z" fill="#eef9e8" />
                <polygon points="995,26 960,70 1030,70" fill="#1e3e22" />
                <path d="M995 26 L980 46 L995 43 L1010 46 Z" fill="#eef9e8" />
                <polygon points="1105,34 1074,70 1136,70" fill="#17311b" />
                <path d="M1105 34 L1091 51 L1105 48 L1119 51 Z" fill="#eef9e8" />

                <g transform="translate(345, 42)">
                    <circle cx="0" cy="22" r="11.5" fill="#f3fbf0" stroke="#b7df82" stroke-width="1.2" />
                    <circle cx="0" cy="8.5" r="8" fill="#f3fbf0" stroke="#b7df82" stroke-width="1.2" />
                    <circle cx="0" cy="-3" r="5.5" fill="#f3fbf0" stroke="#b7df82" stroke-width="1.2" />
                    <circle cx="-1.9" cy="-4" r="1" fill="#122110" />
                    <circle cx="1.9" cy="-4" r="1" fill="#122110" />
                    <polygon points="0.8,-2 5.5,-0.5 0.8,1" fill="#e8b248" />
                </g>

                <g transform="translate(840, 44)">
                    <circle cx="0" cy="20" r="10.5" fill="#f3fbf0" stroke="#b7df82" stroke-width="1.2" />
                    <circle cx="0" cy="7.5" r="7.5" fill="#f3fbf0" stroke="#b7df82" stroke-width="1.2" />
                    <circle cx="0" cy="-3" r="5" fill="#f3fbf0" stroke="#b7df82" stroke-width="1.2" />
                    <circle cx="-1.7" cy="-4" r="1" fill="#122110" />
                    <circle cx="1.7" cy="-4" r="1" fill="#122110" />
                    <polygon points="0.8,-2 5,-0.5 0.8,1" fill="#e8b248" />
                </g>
            </svg>
        `;
        document.body.appendChild(scenery);
    }

    function applyNewYear(enabled) {
        if (!document.body) return;
        localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
        document.body.classList.toggle("ny-mode-active", enabled);

        if (enabled) {
            ensureGarland();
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
        ensureStyle();
        const nav = document.querySelector("nav.main-nav");
        if (nav && !document.getElementById("nyModeToggleBtn")) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.id = "nyModeToggleBtn";
            btn.className = "ny-toggle-btn";
            btn.addEventListener("click", () => {
                const current = localStorage.getItem(STORAGE_KEY) === "1";
                applyNewYear(!current);
            });
            nav.appendChild(btn);
        }

        const saved = localStorage.getItem(STORAGE_KEY) === "1";
        applyNewYear(saved);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountToggle);
    } else {
        mountToggle();
    }

    window.addEventListener("storage", (e) => {
        if (e.key === STORAGE_KEY) {
            applyNewYear(e.newValue === "1");
        }
    });
})();
(function initPortalAtmosphere() {
    const STORAGE_KEY = "forestAtmosphereMode"; // "forest" | "fireflies" | "fog"

    const MOOD_CONFIG = {
        forest: {
            bodyClasses: [],
            text: "Уяви нічний хвойний ліс. Повітря прохолодне й тихе. Сфокусуйся на світлі кола."
        },
        fireflies: {
            bodyClasses: ["mode-fireflies", "fireflies-theme-active"],
            text: "Навколо повільно спалахують теплі вогники світлячків — дихай рівно й спокійно."
        },
        fog: {
            bodyClasses: ["mode-fog", "mode-mist"],
            text: "Густий нічний туман м'яко приглушує звуки й зайві думки навколо."
        }
    };

    function ensureFirefliesLayer() {
        if (!document.body) return null;
        let layer = document.getElementById("fireflies-layer");
        if (!layer) {
            layer = document.createElement("div");
            layer.id = "fireflies-layer";
            layer.setAttribute("aria-hidden", "true");
            document.body.appendChild(layer);
        }

        if (layer.children.length === 0) {
            for (let i = 0; i < 18; i++) {
                const dot = document.createElement("span");
                dot.className = "firefly-dot";
                dot.style.left = `${6 + Math.random() * 88}vw`;
                dot.style.top = `${10 + Math.random() * 80}vh`;
                dot.style.animationDuration = `${9 + Math.random() * 8}s, ${2.6 + Math.random() * 2.4}s`;
                dot.style.animationDelay = `${-Math.random() * 10}s, ${-Math.random() * 4}s`;
                layer.appendChild(dot);
            }
        }
        return layer;
    }

    function detectModeFromText(labelText) {
        const t = (labelText || "").toLowerCase();
        if (t.includes("світляч")) return "fireflies";
        if (t.includes("туман")) return "fog";
        return "forest";
    }

    function applyAtmosphereMode(mode) {
        if (!document.body) return;
        const safeMode = MOOD_CONFIG[mode] ? mode : "forest";
        const cfg = MOOD_CONFIG[safeMode];

        // Прибираємо попередні класи режимів атмосфери
        document.body.classList.remove("mode-fireflies", "fireflies-theme-active", "mode-fog", "mode-mist");

        if (cfg.bodyClasses.length > 0) {
            document.body.classList.add(...cfg.bodyClasses);
        }

        const firefliesLayer = ensureFirefliesLayer();
        if (firefliesLayer) {
            firefliesLayer.style.display = safeMode === "fireflies" ? "block" : "none";
        }

        const moodTextEl = document.querySelector(".portal-mood-text");
        if (moodTextEl) {
            moodTextEl.textContent = cfg.text;
        }

        const chips = document.querySelectorAll(".portal-controls .mood-chip");
        chips.forEach((chip) => {
            const chipMode = chip.dataset.mode || detectModeFromText(chip.textContent);
            chip.dataset.mode = chipMode;
            chip.classList.toggle("active", chipMode === safeMode);
            chip.setAttribute("aria-pressed", chipMode === safeMode ? "true" : "false");
        });

        try {
            localStorage.setItem(STORAGE_KEY, safeMode);
        } catch (e) {}
    }

    function bindAtmosphereControls() {
        const chips = document.querySelectorAll(".portal-controls .mood-chip");
        chips.forEach((chip) => {
            const chipMode = chip.dataset.mode || detectModeFromText(chip.textContent);
            chip.dataset.mode = chipMode;
            chip.addEventListener("click", () => {
                applyAtmosphereMode(chipMode);
            });
        });

        let savedMode = "forest";
        try {
            savedMode = localStorage.getItem(STORAGE_KEY) || "forest";
        } catch (e) {}

        applyAtmosphereMode(savedMode);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bindAtmosphereControls);
    } else {
        bindAtmosphereControls();
    }

    window.addEventListener("storage", (e) => {
        if (e.key === STORAGE_KEY && e.newValue) {
            applyAtmosphereMode(e.newValue);
        }
    });
})();