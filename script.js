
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
// Плаваюча кнопка «Вгору» — на початку файлу, щоб не залежати від помилок нижче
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
                    transition: opacity 0.2s ease, transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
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