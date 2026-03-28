// تأثير تغيير شكل الهيدر عند التمرير
window.addEventListener('scroll', function () {
    const header = document.querySelector('.header');
    header.classList.toggle('scrolled', window.scrollY > 50);
});
const darkToggle = document.getElementById('darkToggle');
const icon = darkToggle.querySelector('.icon');

darkToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    // تبديل الأيقونة
    if (document.body.classList.contains('dark-mode')) {
        icon.textContent = "☀️"; // وضع نهاري
    } else {
        icon.textContent = "🌙"; // وضع ليلي
    }
});



// ===============================
// فتح نافذة الحجز عند الضغط على الأزرار
// ===============================
document.querySelectorAll('.book-btn, .hero-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('bookingPopup').style.display = 'flex';
    });
});


// ===============================
// إغلاق النافذة عند الضغط على ×
// ===============================
document.getElementById('closePopup').addEventListener('click', function() {
    document.getElementById('bookingPopup').style.display = 'none';
});


// ===============================
// إغلاق النافذة عند الضغط خارجها
// ===============================
window.addEventListener('click', function(e) {
    const popup = document.getElementById('bookingPopup');
    if (e.target === popup) {
        popup.style.display = 'none';
    }
});


// ===============================
// عند إرسال الفورم → لودر → صوت → نجاح
// ===============================
document.querySelector('.popup-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const loader = document.getElementById('loadingSpinner');
    const success = document.getElementById('successMessage');
    const popup = document.getElementById('bookingPopup');
    const sound = document.getElementById('successSound');

    // إظهار دائرة التحميل
    loader.style.display = 'flex';

    // بعد ثانيتين: إخفاء التحميل → إظهار رسالة النجاح + تشغيل الصوت
    setTimeout(() => {
        loader.style.display = 'none';
        success.style.display = 'flex';

        // تشغيل صوت النجاح
        sound.play();

        // بعد 3 ثواني: إخفاء الرسالة وإغلاق النافذة
        setTimeout(() => {
            success.style.display = 'none';
            popup.style.display = 'none';
        }, 3000);

    }, 2000);
});

// فتح وإغلاق قائمة الموبايل
const menuToggle = document.getElementById('menuToggle');
const navbar = document.querySelector('.navbar');

menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
});


function showProcedure(title, desc, imgSrc) {
    document.getElementById("procedureTitle").textContent = title;
    document.getElementById("procedureDesc").textContent = desc;
    document.getElementById("procedureImage").src = imgSrc;

    document.getElementById("procedurePopup").style.display = "flex";
}

document.getElementById("closeProcedure").onclick = function() {
    document.getElementById("procedurePopup").style.display = "none";
};

/* ربط زر احجز الآن بنافذة الحجز الأساسية */
document.querySelector(".procedure-book-btn").onclick = function(e) {
    e.preventDefault();
    document.getElementById("procedurePopup").style.display = "none";
    document.getElementById("bookingPopup").style.display = "flex";
};



