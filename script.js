const ticketForm = document.getElementById("ticket-form");
const servicesDiv = document.getElementById("services");
const summaryDiv = document.getElementById("summary");
const summaryContent = document.getElementById("summary-content");

const bookBtn = document.getElementById("book-ticket");
const confirmBtn = document.getElementById("confirm-services");

let bookingData = {
    passenger: "",
    personalId: "",
    passportNumber: "",
    passportFile: "",
    numPeople: "",
    destination: "",
    date: "",
    hotel: "",
    services: [],
    total: 0
};

// ------- خطوة 1: حجز التذكرة -------
bookBtn.addEventListener("click", () => {
    const name = document.getElementById("passenger-name").value;
    const personalId = document.getElementById("personal-id").value;
    const passportNumber = document.getElementById("passport-number").value;
    const passportFile = document.getElementById("passport-file").files[0];
    const numPeople = document.getElementById("num-people").value;
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("travel-date").value;

    // التحقق من الحقول
    if (!name || !personalId || !passportNumber || !passportFile || !numPeople || !destination || !date) {
        alert("يرجى ملء جميع الحقول وتحميل صورة الجواز!");
        return;
    }

    // التحقق من رقم الشخص (10 أرقام فقط)
    if (!/^\d{10}$/.test(personalId)) {
        alert("رقم الشخص يجب أن يكون 10 أرقام!");
        return;
    }

    // التحقق من رقم الجواز (9 أحرف أو أرقام)
    if (!/^[A-Z0-9]{9}$/.test(passportNumber.toUpperCase())) {
        alert("رقم الجواز يجب أن يكون 9 أحرف/أرقام!");
        return;
    }

    bookingData.passenger = name;
    bookingData.personalId = personalId;
    bookingData.passportNumber = passportNumber.toUpperCase();
    bookingData.passportFile = URL.createObjectURL(passportFile);
    bookingData.numPeople = numPeople;
    bookingData.destination = destination;
    bookingData.date = date;

    ticketForm.classList.add("hidden");
    servicesDiv.classList.remove("hidden");
});

// ------- خطوة 2: اختيار الفندق والخدمات -------
confirmBtn.addEventListener("click", () => {
    const hotel = document.getElementById("hotel-select").value;
    if (!hotel) {
        alert("رجاءً اختر الفندق!");
        return;
    }

    bookingData.hotel = hotel;

    // حساب مجموع الفندق
    if (hotel.includes("200")) bookingData.total += 200;
    if (hotel.includes("150")) bookingData.total += 150;
    if (hotel.includes("180")) bookingData.total += 180;

    // الخدمات
    const serviceCheckboxes = document.querySelectorAll(".service");
    serviceCheckboxes.forEach(chk => {
        if (chk.checked) {
            bookingData.services.push({
                text: chk.parentElement.innerText,
                price: Number(chk.dataset.price)
            });
            bookingData.total += Number(chk.dataset.price);
        }
    });

    servicesDiv.classList.add("hidden");
    summaryDiv.classList.remove("hidden");

    updateSummary();
});

// ------- ملخص الحجز -------
function updateSummary() {

    let serviceHTML = bookingData.services.length === 0
        ? "<li>لا توجد خدمات إضافية</li>"
        : bookingData.services.map(s => `<li>${s.text}</li>`).join("");

    summaryContent.innerHTML = `
        <p><strong>اسم المسافر:</strong> ${bookingData.passenger}</p>
        <p><strong>رقم الشخص:</strong> ${bookingData.personalId}</p>
        <p><strong>رقم الجواز:</strong> ${bookingData.passportNumber}</p>
        <p><strong>عدد الأفراد:</strong> ${bookingData.numPeople}</p>
        <p><strong>الوجهة:</strong> ${bookingData.destination}</p>
        <p><strong>تاريخ السفر:</strong> ${bookingData.date}</p>
        <p><strong>الفندق:</strong> ${bookingData.hotel}</p>
        <p><strong>الخدمات:</strong></p>
        <ul>${serviceHTML}</ul>
        <p><strong>المجموع الكلي:</strong> ${bookingData.total}$</p>

        <p><strong>صورة الجواز:</strong></p>
        <img id="passport-preview" src="${bookingData.passportFile}" width="180">
    `;

    // تكبير صورة الجواز
    const img = document.getElementById("passport-preview");
    img.addEventListener("click", () => {
        const modal = document.createElement("div");
        modal.className = "modal";
        modal.innerHTML = `<img src="${bookingData.passportFile}" style="max-width:90%;border-radius:15px;">`;
        document.body.appendChild(modal);
        modal.addEventListener("click", () => modal.remove());
    });
}
