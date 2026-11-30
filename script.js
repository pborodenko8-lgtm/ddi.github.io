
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
            message.textContent = "⚠️ Помилка: будь ласка, поставте прапорець підтвердження запису на курс!";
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