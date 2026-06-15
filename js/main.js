// ===== TOAST NOTIFICATION =====
function showToast(message) {
    // Видаляємо старий тост, якщо є
    const oldToast = document.querySelector('.toast-msg');
    if (oldToast) oldToast.remove();
    
    // Створюємо новий тост
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.textContent = message || '✅ Дякуємо! Ми зв\'яжемося з вами.';
    document.body.appendChild(toast);
    
    // Анімація появи
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Зникає через 3 секунди
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== SCROLL ANIMATION (Intersection Observer) =====
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.service-card, .portfolio-card, .about-card, .contact-form, .hero-content');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    
    elements.forEach(el => observer.observe(el));
};

// ===== FORM HANDLER =====
const initForm = () => {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        
        let hasError = false;
        
        // Валідація
        if (!name.value.trim()) {
            name.style.borderColor = '#ef4444';
            hasError = true;
        } else {
            name.style.borderColor = '';
        }
        
        if (!email.value.trim() || !email.value.includes('@')) {
            email.style.borderColor = '#ef4444';
            hasError = true;
        } else {
            email.style.borderColor = '';
        }
        
        if (!message.value.trim()) {
            message.style.borderColor = '#ef4444';
            hasError = true;
        } else {
            message.style.borderColor = '';
        }
        
        if (hasError) {
            showToast('❌ Будь ласка, заповніть всі поля коректно.');
            return;
        }
        
        // Логування в консоль (імітація відправки)
        console.log('📨 Форма надіслана:', {
            name: name.value,
            email: email.value,
            message: message.value,
            timestamp: new Date().toISOString()
        });
        
        // Показуємо успішне повідомлення
        showToast(`✨ Дякуємо, ${name.value.split(' ')[0]}! Ваш запит отримано.`);
        
        // Очищуємо форму
        form.reset();
    });
};

// ===== SMOOTH SCROLL FOR "GET STARTED" BUTTON =====
const initSmoothScroll = () => {
    const btn = document.getElementById('getStartedBtn');
    if (!btn) return;
    
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
};

// ===== ADD HOVER EFFECTS ON CARDS (додатковий ефект) =====
const initCardEffects = () => {
    const cards = document.querySelectorAll('.service-card, .portfolio-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.3s ease';
        });
    });
};

// ===== INIT ALL =====
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
    initForm();
    initSmoothScroll();
    initCardEffects();
    
    console.log('🚀 NovaWeb Studio сайт завантажено!');
});