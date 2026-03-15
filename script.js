// 1. Menu Mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 2. Smooth Scroll (Navegação Suave)
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId.length > 1) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                navLinks.classList.remove('active');
            }
        }
    });
});

// 3. Efeito Typewriter no Título Hero
const heroTitle = document.querySelector('.hero h1');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    typeWriter();
}

// 4. Manipulação do Formulário e Animação do Avatar
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formMessage'); // ID unificado
const avatar = document.querySelector('.contact-avatar');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const submitBtn = this.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'A enviar...';

        // Simulação de envio
        setTimeout(() => {
            formStatus.textContent = 'Mensagem enviada com sucesso! Entraremos em contacto em breve.';
            formStatus.style.color = '#00a99d'; // Verde Txelene
            this.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar';

            // Animação do Avatar (se existir)
            if (avatar) {
                avatar.style.transform = 'scale(1.1) translateY(-30px)';
                setTimeout(() => { avatar.style.transform = 'scale(1) translateY(0)'; }, 500);
            }
        }, 1500);
    });
}

// 5. Ativador de Animações (Scroll Reveal)
const observerOptions = { threshold: 0.2 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, .markets-hero, .step-card').forEach(el => {
    observer.observe(el);
});

// 6. Header Inteligente (Esconder ao rolar)
let lastScrollTop = 0;
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        header.style.opacity = "0.1"; // Quase transparente ao descer
    } else {
        header.style.opacity = "1"; // Visível ao subir
    }
    lastScrollTop = scrollTop;
});

const translations = {
    pt: {
        nav_about: "Sobre",
        nav_services: "Serviços",
        nav_approach: "Método",
        nav_markets: "Mercados",
        nav_contact: "Contacto",
        hero_title: "Potência Gráfica e Consultoria Estratégica na África Austral",
        about_title: "Sobre a Txelene",
        about_text: "Desde 2018, a Txelene Graphics & Consulting consolidou-se como um pilar de inovação. Nascemos para preencher a lacuna entre a visão criativa e a execução técnica impecável.",
        services_title: "O que Fazemos",
        approach_title: "Nosso Método",
        markets_title: "Presença Regional",
        contact_slogan: "Vamos fazer negócio!",
        btn_send: "Enviar Proposta"
    },
    en: {
        nav_about: "About",
        nav_services: "Services",
        nav_approach: "Method",
        nav_markets: "Markets",
        nav_contact: "Contact",
        hero_title: "Graphics Powerhouse & Strategic Consulting in Southern Africa",
        about_title: "About Txelene",
        about_text: "Since 2018, Txelene Graphics & Consulting has established itself as a pillar of innovation. We were born to bridge the gap between creative vision and flawless technical execution.",
        services_title: "What We Do",
        approach_title: "Our Method",
        markets_title: "Regional Presence",
        contact_slogan: "Let's do business!",
        btn_send: "Send Proposal"
    }
};

const langToggle = document.getElementById('langToggle');
let currentLang = 'pt';

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'pt' ? 'en' : 'pt';
    langToggle.textContent = currentLang === 'pt' ? 'EN' : 'PT';
    updateLanguage();
});

function updateLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            element.textContent = translations[currentLang][key];
        }
    });
}