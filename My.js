// ====================Scroll===============================
window.scrollTo({
    top: 0,
    behavior: "smooth"
});
let btn = document.getElementById("scrollTopBtn");

// يظهر لما تنزل لتحت
window.onscroll = function () {
    if (window.scrollY > 300) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

btn.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};
// ====================Scroll===============================
// ======================Start- Logo Download======================== 
window.addEventListener("load", function () {
    const loader = document.getElementById("preloader");
    // تأخير بسيط جداً (اختياري) عشان اليوزر يلحق يشوف اللوجو
    setTimeout(() => {
        loader.classList.add("loader-hidden");
    }, 1000);
});
// ======================End- Logo Download======================== 
// التحكم في فتح وإغلاق القائمة في الموبايل
const mobileToggle = document.getElementById('mobile-toggle');
const sidebar = document.getElementById('sidebar');

mobileToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// التنقل بين الأقسام (Navigation Logic)
const navItems = document.querySelectorAll('.nav-item');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        }

        const targetId = item.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

window.addEventListener('scroll', () => {
    let current = "";
    const sections = document.querySelectorAll('section, .card');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// ========================Start Logo=============================

// 2. وظيفة تغيير شفافية الشريط عند السكرول
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});
// ========================End Logo=============================
// ======================Start-النافذه التي تظهر عند الضغط على  السهم====================
//1 وظيفة عرض المشاريع
const modal1 = document.getElementById("modal1");
const closeBtn = document.getElementById("closeModal1");
const title = document.getElementById("projectTitle1");
const desc = document.getElementById("projectDesc1");
const img = document.getElementById("projectImg1");
const githubBtn = document.getElementById("githubBtn1");
const liveBtn = document.getElementById("liveBtn1");
const buttons = document.querySelectorAll(".openModal1");

// فتح + تغيير المحتوى بسلاسة
buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        // Animation خفيفة للتغيير
        img.style.opacity = "0";
        title.style.opacity = "0";
        desc.style.opacity = "0";

        setTimeout(() => {
            title.textContent = btn.dataset.title;
            desc.textContent = btn.dataset.desc;
            img.src = btn.dataset.img;
            githubBtn.href = btn.dataset.github;
            liveBtn.href = btn.dataset.live;

            img.style.opacity = "1";
            title.style.opacity = "1";
            desc.style.opacity = "1";
        }, 200);

        modal1.style.display = "block";
    });
});

// قفل
closeBtn.onclick = () => {
    modal1.style.display = "none";
};
// قفل بالضغط برا
window.onclick = (e) => {
    if (e.target === modal1) modal1.style.display = "none";
};
// قفل بزر ESC
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal1.style.display = "none";
    }
});

// 2وظيفة عرض المشاريع
const modal2 = document.getElementById("modal2");
const closeBtn2 = document.getElementById("closeModal2");
const title2 = document.getElementById("projectTitle2");
const desc2 = document.getElementById("projectDesc2");
const img2 = document.getElementById("projectImg2");
const githubBtn2 = document.getElementById("githubBtn2");
const liveBtn2 = document.getElementById("liveBtn2");
const buttons2 = document.querySelectorAll(".openModal2");

// فتح + تغيير المحتوى بسلاسة
buttons2.forEach(btn => {
    btn.addEventListener("click", () => {

        // Animation خفيفة للتغيير
        img.style.opacity = "0";
        title.style.opacity = "0";
        desc.style.opacity = "0";

        setTimeout(() => {
            title2.textContent = btn.dataset.title;
            desc2.textContent = btn.dataset.desc;
            img2.src = btn.dataset.img;
            githubBtn2.href = btn.dataset.github;
            liveBtn2.href = btn.dataset.live;

            img2.style.opacity = "1";
            title.style.opacity = "1";
            desc.style.opacity = "1";
        }, 200);

        modal2.style.display = "block";
    });
});

// قفل
closeBtn2.onclick = () => {
    modal2.style.display = "none";
};

// قفل بالضغط برا
window.onclick = (e) => {
    if (e.target === modal2) modal2.style.display = "none";
};

// قفل بزر ESC
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal2.style.display = "none";
    }
});
// ======================End-النافذه التي تظهر عند الضغط على  السهم====================