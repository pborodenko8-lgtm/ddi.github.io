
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
        event.preventDefault(); // Зупиняємо перезавантаження сторінки

        // Сюди встав СВОЄ посилання з Formspree!
        let formspreeUrl = "https://formspree.io/f/mwlbebez";

        // 1. Отримуємо значення полів
        let name = document.getElementById("senderName").value.trim();
        let email = document.getElementById("senderEmail").value.trim();
        let messageText = document.getElementById("senderMessage").value.trim();
        let statusBox = document.getElementById("formStatus");

        statusBox.innerHTML = "";

        // Створюємо блок для виведення результату
        let infoMessage = document.createElement("div");
        infoMessage.style.marginTop = "20px";
        infoMessage.style.padding = "15px";
        infoMessage.style.borderRadius = "12px";
        infoMessage.style.maxWidth = "480px";
        infoMessage.style.fontSize = "16px";

        // Функція для оформлення помилки
        function showError(text) {
            infoMessage.textContent = "⚠️ " + text;
            infoMessage.style.backgroundColor = "#3d1414";
            infoMessage.style.border = "2px solid #ff6b6b";
            infoMessage.style.color = "#ffb3b3";
            statusBox.appendChild(infoMessage);
        }

        // 2. Перевірка правильності заповнення полів
        if (name === "" || email === "" || messageText === "") {
            showError("Будь ласка, заповніть усі обов'язкові поля!");
            return;
        }

        // Перевірка формату електронної пошти
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showError("Введіть коректну електронну пошту (наприклад, name@gmail.com)!");
            return;
        }

        // 3. Відправка даних на сервіс Formspree
        try {
            let response = await fetch(formspreeUrl, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                // 4. Виведення повідомлення про успішне надсилання
                infoMessage.textContent = "✅ Дякуємо, " + name + "! Ваше повідомлення успішно надіслано.";
                infoMessage.style.backgroundColor = "#26380a";
                infoMessage.style.border = "2px solid #9acd32";
                infoMessage.style.color = "#b5e655";
                statusBox.appendChild(infoMessage);

                contactForm.reset(); // Очищуємо форму після відправки
            } else {
                showError("Не вдалося надіслати форму. Перевірте посилання Formspree.");
            }
        } catch (error) {
            showError("Помилка з'єднання з сервером. Спробуйте пізніше.");
        }
    });
}