// Menu hamburguer para mobile
        const hamburger = document.querySelector(".hamburger");
        const navMenu = document.querySelector(".nav-menu");

        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        // Fechar menu ao clicar em um item
        document.querySelectorAll(".nav-item").forEach(n => n.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        }));

        // Efeitos interativos
        function compartilhar() {
            if (navigator.share) {
                navigator.share({
                    title: 'Samba de Roda e Swingueira Baiana',
                    text: 'Descubra a magia dos ritmos que nasceram na Bahia!',
                    url: window.location.href
                });
            } else {
                alert('🎵 Obrigado por querer compartilhar nossa cultura! Copie o link e compartilhe nas suas redes sociais!');
            }
        }

        function saberMais() {
            alert('🏛️ Visite o Pelourinho, Casa do Samba e outros locais culturais em Salvador para vivenciar de perto essa tradição milenar!');
        }

        // Animações de scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Aplicar animações aos elementos
        document.addEventListener('DOMContentLoaded', () => {
            const animatedElements = document.querySelectorAll('.instrument-card, .timeline-item, .lugar-card, .comparison-card');
            
            animatedElements.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(50px)';
                el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(el);
            });

            // Smooth scroll para navegação
            document.querySelectorAll('.nav-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    const target = document.querySelector(item.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        });

        // Efeito parallax nas notas musicais
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const notes = document.querySelectorAll('.note');
            
            notes.forEach((note, index) => {
                const speed = 0.5 + (index * 0.1);
                note.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });