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

// بيانات المشاريع (نبدأ بـ 6 )
let allProjects = [
    { id: 1, title: "My Personal Website", desc: "This profile contains everything I have learned and my complete resume.", tags: ["HTML", "CSS", "JS"], date: "May 15, 2026", github: "#", live: "#" },
    { id: 2, title: "Task Manager", desc: "A task management application with authentication and boards.", tags: ["React", "Node.js", "MongoDB"], date: "May 10, 2024", github: "#", live: "#" },
    { id: 3, title: "Real-time Chat App", desc: "A real-time chat application with private rooms and online users.", tags: ["Socket.io", "Express.js", "React"], date: "May 5, 2024", github: "#", live: "#" },
    { id: 4, title: "Notes App", desc: "A simple notes application with categories and search functionality.", tags: ["Vue.js", "Firebase", "Tailwind CSS"], date: "Apr 28, 2024", github: "#", live: "#" },
    { id: 5, title: "Portfolio Website", desc: "Personal portfolio website to showcase projects and skills.", tags: ["Next.js", "Framer Motion", "Tailwind CSS"], date: "Apr 20, 2024", github: "#", live: "#" },
    { id: 6, title: "Weather Dashboard", desc: "Weather dashboard with location search and 7-day forecast.", tags: ["React", "API", "Chart.js"], date: "Apr 15, 2024", github: "#", live: "#" }
];

let currentPage = 1;
const itemsPerPage = 6;

// وظيفة عرض المشاريع
function renderProjects(data = allProjects) {
    const container = document.getElementById('projectsContainer');
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedItems = data.slice(start, end);

    container.innerHTML = '';
    document.getElementById('totalNum').innerText = allProjects.length;

    paginatedItems.forEach(proj => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="card-top">
                <div class="icon-box"><i class="fas fa-project-diagram"></i></div>
                <div>
                    <h4>${proj.title}</h4>
                </div>
            </div>
            <p>${proj.desc}</p>
            <div class="tags">${proj.tags.map(t => `<span>${t}</span>`).join('')}</div>
            <div class="card-footer">
                <div><i class="far fa-calendar"></i> ${proj.date}</div>
                <div><i class="fas fa-code-branch"></i> main</div>
                <div class="arrow-link" onclick="viewDetails(${proj.id})"><i class="fas fa-arrow-right"></i></div>
            </div>
        `;
        container.appendChild(card);
    });

    document.getElementById('pageNumber').innerText = currentPage;
}

// ميزة البحث والاقتراحات
const searchInput = document.getElementById('projectSearch');
const suggestionsBox = document.getElementById('searchSuggestions');

searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    if (term.length > 0) {
        const filtered = allProjects.filter(p => p.title.toLowerCase().includes(term));

        // إظهار الاقتراحات
        suggestionsBox.innerHTML = filtered.map(p => `<div class="suggestion-item">${p.title}</div>`).join('');
        suggestionsBox.style.display = 'block';

        renderProjects(filtered); // تحديث الجريد فوراً
    } else {
        suggestionsBox.style.display = 'none';
        renderProjects();
    }
});

// إغلاق الاقتراحات عند الضغط بعيداً
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) suggestionsBox.style.display = 'none';
});

// Pagination Logic
document.getElementById('nextPage').onclick = () => {
    if (currentPage * itemsPerPage < allProjects.length) {
        currentPage++;
        renderProjects();
    }
};

document.getElementById('prevPage').onclick = () => {
    if (currentPage > 1) {
        currentPage--;
        renderProjects();
    }
};

// ======================End-النافذه التي تظهر عند الضغط على  السهم====================
function openModal() { document.getElementById('projectModal').style.display = 'flex'; }
function closeModal() { document.getElementById('projectModal').style.display = 'none'; }

function addNewProject() {
    const title = document.getElementById('newTitle').value;
    const desc = document.getElementById('newDesc').value;
    const tags = document.getElementById('newTags').value.split(',').map(t => t.trim());
    const github = document.getElementById('newGithub').value;
    const live = document.getElementById('newLive').value;

    if (title && desc) {
        const newProj = {
            id: Date.now(),
            title: title,
            desc: desc,
            tags: tags,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            github: github || "#",
            live: live || "#"
        };
        allProjects.unshift(newProj);
        renderProjects();
        closeModal();
    }
}

// عرض التفاصيل
function viewDetails(id) {
    const proj = allProjects.find(p => p.id === id);
    const content = document.getElementById('detailsContent');
    content.innerHTML = `
        <h2 style="color:var(--accent); margin-bottom:15px;">${proj.title}</h2>
        <p style="color:var(--text-muted); line-height:1.6;">${proj.desc}</p>
        <div class="detail-btns">
            
        </div>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function closeDetails() { document.getElementById('modal').style.display = 'none'; }

// البداية
renderProjects();
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeModal");
closeBtn.onclick = () => {
    modal.style.display = "none";
};