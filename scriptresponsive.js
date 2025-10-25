// Comportamento de accordion no footer (para mobile)
document.addEventListener('DOMContentLoaded', function() {
    const footerTitles = document.querySelectorAll('.footer-title');
    
    // Verifica se é mobile
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        footerTitles.forEach(title => {
            title.addEventListener('click', function() {
                this.parentElement.classList.toggle('active');
            });
        });
    }
    
    // Fechar o menu mobile ao clicar fora dele
    document.addEventListener('click', function(e) {
        const nav = document.getElementById('nav');
        const menuToggle = document.getElementById('menuToggle');
        
        if (nav.classList.contains('active') && 
            !nav.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
        }
    });
    
    // Ajustar comportamento do footer accordion ao redimensionar a janela
    window.addEventListener('resize', function() {
        const isNowMobile = window.innerWidth <= 768;
        
        if (isNowMobile) {
            // Adiciona eventos de clique para accordion
            footerTitles.forEach(title => {
                title.addEventListener('click', function() {
                    this.parentElement.classList.toggle('active');
                });
            });
        } else {
            // Remove eventos de clique e abre todos os accordions
            footerTitles.forEach(title => {
                title.parentElement.classList.add('active');
                
                // Remove event listeners específicos (simplificado)
                const newTitle = title.cloneNode(true);
                title.parentNode.replaceChild(newTitle, title);
            });
        }
    });
});