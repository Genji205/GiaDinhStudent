document.addEventListener('DOMContentLoaded', () => {
    // Sidebar Interactivity
    const menuItems = document.querySelectorAll('.menu li');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (item.querySelector('.arrow')) {
                e.preventDefault();
                item.classList.toggle('active');
            } else {
                menuItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
            }
        });
    });

    // Calendar & Interactivity elements
    const dateInput = document.getElementById('dateInput');
    const dateDisplay = document.getElementById('dateDisplay');
    const calendarBtn = document.getElementById('calendarBtn');
    const btnCurrent = document.getElementById('btnCurrent');
    const btnPrint = document.getElementById('btnPrint');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    const btnFullscreen = document.getElementById('btnFullscreen');
    const scheduleContainer = document.querySelector('.schedule-container');

    // Helper: Find Monday of the week for a given date
    function getMonday(date) {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1);
        return new Date(d.setDate(diff));
    }

    // Helper: Format Date as DD/MM/YYYY
    function formatDate(date) {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    }

    // Helper: Format Date as YYYY-MM-DD for native input
    function formatDateISO(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    let currentSelectedDate = new Date('2026-05-25');

    // Update table dates header and show/hide events dynamically
    function updateTable(date) {
        currentSelectedDate = new Date(date);

        // 1. Update display input value
        dateDisplay.value = formatDate(currentSelectedDate);

        // 2. Update hidden native date input value
        dateInput.value = formatDateISO(currentSelectedDate);

        // 3. Calculate Monday of this week and update column headers
        const monday = getMonday(currentSelectedDate);
        const ths = document.querySelectorAll('.schedule-table thead th');

        for (let i = 1; i <= 7; i++) {
            const currentDate = new Date(monday);
            currentDate.setDate(monday.getDate() + (i - 1));

            const dayName = i === 7 ? 'Chủ nhật' : `Thứ ${i + 1}`;
            const formattedDate = formatDate(currentDate);
            ths[i].innerHTML = `${dayName}<br>${formattedDate}`;
        }

        // 4. Toggle showing event cards for 10 weeks starting from May 25th 2026
        const selectedMonday = getMonday(currentSelectedDate);
        const originalMonday = getMonday(new Date('2026-05-25'));

        // Calculate difference in weeks
        const diffTime = selectedMonday.getTime() - originalMonday.getTime();
        const diffWeeks = Math.round(diffTime / (1000 * 3600 * 24 * 7));

        const isWithin10Weeks = (diffWeeks >= 0 && diffWeeks < 11);

        const eventCards = document.querySelectorAll('.event-card');
        eventCards.forEach(card => {
            card.style.display = isWithin10Weeks ? 'block' : 'none';
        });
    }

    // Trigger date picker
    function openDatePicker() {
        if (typeof dateInput.showPicker === 'function') {
            dateInput.showPicker();
        } else {
            dateInput.click();
        }
    }

    dateDisplay.addEventListener('click', openDatePicker);
    calendarBtn.addEventListener('click', openDatePicker);

    // Handle selected date change
    dateInput.addEventListener('change', (e) => {
        const newDate = new Date(e.target.value);
        if (!isNaN(newDate.getTime())) {
            updateTable(newDate);
        }
    });

    // Navigation buttons
    btnPrev.addEventListener('click', () => {
        const prevWeek = new Date(currentSelectedDate);
        prevWeek.setDate(currentSelectedDate.getDate() - 7);
        updateTable(prevWeek);
    });

    btnNext.addEventListener('click', () => {
        const nextWeek = new Date(currentSelectedDate);
        nextWeek.setDate(currentSelectedDate.getDate() + 7);
        updateTable(nextWeek);
    });

    btnCurrent.addEventListener('click', () => {
        updateTable(new Date());
    });

    // Print button
    btnPrint.addEventListener('click', () => {
        window.print();
    });

    // Fullscreen button
    btnFullscreen.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            scheduleContainer.requestFullscreen().catch(err => {
                console.warn(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    });
});
