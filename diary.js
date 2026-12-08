// Автоматичне підставлення поточної дати
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('sleepDate');
    if (dateInput) {
        dateInput.valueAsDate = new Date();
    }
    loadRecords();
});

const sleepForm = document.getElementById('sleepForm');
const sleepRecordsList = document.getElementById('sleepRecordsList');
const totalRecordsCount = document.getElementById('totalRecordsCount');

function loadRecords() {
    const records = JSON.parse(localStorage.getItem('sleepRecords')) || [];
    if (totalRecordsCount) {
        totalRecordsCount.textContent = `Записів: ${records.length}`;
    }

    if (!sleepRecordsList) return;

    if (records.length === 0) {
        sleepRecordsList.innerHTML = '<p style="color: #b5e655; font-style: italic;">Тут поки немає карток. Додай перший запис ліворуч! 🌲</p>';
        return;
    }

    let html = '';
    records.forEach((rec, index) => {
        html += `
            <div class="day-record-card">
                <div class="day-card-top">
                    <strong style="color: #d4ff70; font-size: 1.05rem;">📅 ${rec.date}</strong>
                    <span class="hours-badge">⏳ ${rec.hours} год</span>
                </div>
                <p style="margin: 6px 0; color: #e8f5c8; font-size: 0.95rem;"><strong>Стан:</strong> ${rec.quality}</p>
                ${rec.dream ? `<p style="margin: 6px 0; color: #b5e655; font-size: 0.9rem; background: rgba(26,36,8,0.6); padding: 8px; border-radius: 8px;"><strong>Сон:</strong> ${rec.dream}</p>` : ''}
                <button onclick="deleteRecord(${index})" style="background: transparent; color: #ff6b6b; border: 1px solid #ff6b6b; border-radius: 8px; padding: 4px 10px; font-size: 0.78rem; cursor: pointer; margin-top: 6px; transition: 0.2s;">Видалити картку</button>
            </div>
        `;
    });
    sleepRecordsList.innerHTML = html;
}

if (sleepForm) {
    sleepForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const date = document.getElementById('sleepDate').value;
        const hours = document.getElementById('sleepHours').value;
        const quality = document.getElementById('sleepQuality').value;
        const dream = document.getElementById('sleepDream').value;

        const newRecord = { date, hours, quality, dream };
        const records = JSON.parse(localStorage.getItem('sleepRecords')) || [];
        
        records.unshift(newRecord);
        localStorage.setItem('sleepRecords', JSON.stringify(records));

        sleepForm.reset();
        document.getElementById('sleepDate').valueAsDate = new Date();
        loadRecords();
    });
}

window.deleteRecord = function(index) {
    const records = JSON.parse(localStorage.getItem('sleepRecords')) || [];
    records.splice(index, 1);
    localStorage.setItem('sleepRecords', JSON.stringify(records));
    loadRecords();
};