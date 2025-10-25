// Scroll suave entre as seções
document.addEventListener('DOMContentLoaded', function() {
    // Menu responsivo (hambúrguer)
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
    });
    
    // Fechar menu ao clicar em um link (para mobile)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });
    
    // Scroll suave para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Animações de entrada ao rolar a página
    const fadeElements = document.querySelectorAll('.service-card, .product-category, .testimonial-card, .contact-info, .map-container');
    
    const fadeInOnScroll = function() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('fade-in', 'visible');
            }
        });
    };
    
    // Adiciona a classe fade-in inicialmente
    fadeElements.forEach(element => {
        element.classList.add('fade-in');
    });
    
    // Verifica elementos visíveis no carregamento
    window.addEventListener('load', fadeInOnScroll);
    
    // Verifica elementos visíveis no scroll
    window.addEventListener('scroll', fadeInOnScroll);
    
    // Botões de agendamento
    const scheduleButtons = document.querySelectorAll('.btn-primary, .btn-hero');
    scheduleButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Em breve: Sistema de agendamento online! Enquanto isso, entre em contato pelo WhatsApp.');
        });
    });
    
    // Botões "Saiba mais" dos produtos
    const productButtons = document.querySelectorAll('.btn-secondary');
    productButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.closest('.product-item').querySelector('h4').textContent;
            alert(`Informações sobre ${productName} em breve!`);
        });
    });
    
    // Efeito parallax na seção Hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
    
    // Header com background ao rolar
    window.addEventListener('scroll', function() {
        const header = document.getElementById('header');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(13, 13, 13, 0.98)';
        } else {
            header.style.backgroundColor = 'rgba(13, 13, 13, 0.95)';
        }
    });
});