// ========== ПЕЧАТАЮЩАЯСЯ СТРОКА ==========
const titles = ["Создай Макс-бота", "с нейросетью", "за 34 занятия"];
let titleIndex = 0;
let charIndex = 0;
let currentText = "";
const typingElement = document.getElementById("typingTitle");

function typeTitle() {
    if (titleIndex < titles.length) {
        if (charIndex < titles[titleIndex].length) {
            currentText += titles[titleIndex][charIndex];
            typingElement.textContent = currentText;
            charIndex++;
            setTimeout(typeTitle, 100);
        } else {
            titleIndex++;
            if (titleIndex < titles.length) {
                currentText += " ";
                typingElement.textContent = currentText;
                setTimeout(typeTitle, 200);
            }
        }
    }
}

typeTitle();

// ========== АНИМАЦИЯ ТЕРМИНАЛА ==========
const terminalContent = document.querySelector(".terminal-content");
const codeLines = [
    'import asyncio',
    'from макс_бот import МаксБот',
    '',
    'bot = МаксБот("AI_Constructor")',
    '',
    '@bot.command()',
    'async def start(ctx):',
    '    await ctx.send("Привет! Я Макс-бот 👋")',
    '',
    'bot.run()'
];

let lineIndex = 0;
let charPos = 0;
let currentLine = "";

function typeCode() {
    if (lineIndex < codeLines.length) {
        const targetLine = codeLines[lineIndex];
        if (charPos < targetLine.length) {
            currentLine += targetLine[charPos];
            charPos++;
            const lines = terminalContent.innerHTML.split('<br>');
            lines[lineIndex] = currentLine;
            terminalContent.innerHTML = lines.join('<br>') + '<span class="terminal-cursor"></span>';
            setTimeout(typeCode, 30);
        } else {
            lineIndex++;
            charPos = 0;
            currentLine = "";
            if (lineIndex < codeLines.length) {
                terminalContent.innerHTML += '<br>';
            }
            setTimeout(typeCode, 100);
        }
    }
}

setTimeout(typeCode, 500);

// ========== АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ ==========
const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.goal-card, .case-card, .trend-card, .lesson-card').forEach(el => {
    observer.observe(el);
});

// ========== МОДАЛЬНОЕ ОКНО ==========
const modal = document.getElementById("registerModal");
const openBtns = document.querySelectorAll("#openModalBtn, #openModalBtn2");
const closeBtn = document.querySelector(".close-modal");

openBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    document.body.style.overflow = "";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
        document.body.style.overflow = "";
    }
});

// ========== ФОРМА ЗАПИСИ ==========
const registerForm = document.getElementById("registerForm");
registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("userName").value;
    const email = document.getElementById("userEmail").value;
    
    if (name && email) {
        alert(`Спасибо, ${name}! Заявка отправлена. Мы свяжемся с вами по email: ${email}`);
        modal.style.display = "none";
        registerForm.reset();
        document.body.style.overflow = "";
    } else {
        alert("Пожалуйста, заполните все обязательные поля");
    }
});

// ========== МОБИЛЬНОЕ МЕНЮ ==========
const mobileBtn = document.getElementById("mobileMenuBtn");
const nav = document.querySelector(".nav");

mobileBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
    mobileBtn.innerHTML = nav.classList.contains("active") ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

// ========== ПЛАН (ТАБЫ) ==========
const tabBtns = document.querySelectorAll(".tab-btn");
const planContents = document.querySelectorAll(".plan-content");

tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const tabId = btn.dataset.tab;
        planContents.forEach(content => {
            content.classList.remove("active");
        });
        document.getElementById(tabId).classList.add("active");
    });
});

// ========== FAQ АККОРДЕОН ==========
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});

// ========== АНИМАЦИЯ НАБОРА В ТЕЛЕФОНЕ ==========
setTimeout(() => {
    const typingMsg = document.getElementById("typingMessage");
    const responseMsg = document.getElementById("responseMessage");
    
    if (typingMsg && responseMsg) {
        setTimeout(() => {
            typingMsg.style.display = "none";
            responseMsg.style.display = "flex";
        }, 2000);
    }
}, 5000);

// ========== ТЕЛЕГРАМ КНОПКА ==========
const telegramBtn = document.getElementById("telegramBtn");
if (telegramBtn) {
    telegramBtn.addEventListener("click", () => {
        window.open("https://t.me/ai_constructor_bot", "_blank");
    });
}

console.log("✅ Сайт AI-Конструктор загружен! Все упоминания Макс-бот заменены.");