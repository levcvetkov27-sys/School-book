// Добавляем плавную прокрутку для навигационных ссылок
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Обновляем год в футере
        document.addEventListener('DOMContentLoaded', function() {
            const yearElement = document.querySelector('.footer-date');
            const currentYear = new Date().getFullYear();
            yearElement.innerHTML = `<i class="far fa-calendar-alt"></i> ${currentYear} год`;
        });