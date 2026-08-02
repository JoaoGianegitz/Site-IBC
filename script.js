// Toggle Menu Mobile
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

mobileMenuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fechar menu ao clicar em um link (para mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Sistema de Abas (Tabs) para a seção de Contato
function openTab(evt, tabName) {
    // Esconder todas as abas
    const tabContents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].style.display = "none";
    }

    // Remover a classe active de todos os botões de aba
    const tabBtns = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].classList.remove("active");
    }

    // Mostrar a aba atual e ativar o botão
    document.getElementById(tabName).style.display = "block";
    if (evt) evt.currentTarget.classList.add("active");
}

// Função utilitária para chamar uma aba de fora da seção de abas (ex: Botão "Pedir Oração" no Nav)
function selectTab(tabName) {
    openTab(null, tabName);
    
    // Atualiza o estado visual do botão da aba
    const tabBtns = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].classList.remove("active");
        if(tabBtns[i].textContent.toLowerCase().includes('oração') && tabName === 'oracao') {
            tabBtns[i].classList.add("active");
        } else if (tabBtns[i].textContent.toLowerCase().includes('fale') && tabName === 'mensagem') {
            tabBtns[i].classList.add("active");
        }
    }
}

// Gerenciamento de Modais (Abertura e Fechamento)
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if(modal) {
        modal.style.display = "flex";
        // Prevenir scroll do body quando modal está aberto
        document.body.style.overflow = "hidden";
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if(modal) {
        modal.style.display = "none";
        // Restaurar scroll
        document.body.style.overflow = "auto";
    }
}

// Fechar modais clicando do lado de fora (overlay escuro)
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// Lightbox da Galeria de Fotos
const galleryImages = document.querySelectorAll('.gallery-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.style.display = 'flex';
        document.body.style.overflow = "hidden";
    });
});

// Interceptadores de Formulários para simular envio
document.getElementById('formContato')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Nossa equipe entrará em contato em breve.');
    e.target.reset();
});

document.getElementById('formOracao')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Seu pedido de oração foi recebido de forma confidencial. Estaremos intercedendo por você!');
    e.target.reset();
});

document.getElementById('formTestemunho')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Muito obrigado por compartilhar seu testemunho! Ele será revisado pela nossa equipe pastoral em breve.');
    closeModal('testemunhoModal');
    e.target.reset();
});

// Efeito de Animação no Scroll (Fade In nas seções)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // 15% do elemento visível
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Interrompe a observação após a animação acontecer
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    // Adiciona a classe base de animação em todas as tags <section>
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in-section');
        observer.observe(section);
    });
});

// Filtro de Boletins
function filterBoletins(year) {
    // Atualizar classe ativa dos botões
    const buttons = document.querySelectorAll('.boletim-filters .filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // O botão clicado fica ativo (procuramos pelo texto ou evento, mas podemos iterar)
    event.currentTarget.classList.add('active');

    // Filtrar os cards
    const cards = document.querySelectorAll('#boletimGrid .boletim-card');
    cards.forEach(card => {
        if (year === 'todos' || card.getAttribute('data-year') === year) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}
