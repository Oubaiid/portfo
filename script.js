document.addEventListener('DOMContentLoaded', () => {
    
    // ===================================
    // 1. Gestion de la Modale de Projet
    // ===================================
    const modal = document.getElementById('project-modal');
    const closeButton = document.querySelector('.close-button');
    const projectCards = document.querySelectorAll('.project-card');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');

    projectCards.forEach(card => {
        const viewDetailsButton = card.querySelector('.view-details');
        
        if (viewDetailsButton) {
            viewDetailsButton.addEventListener('click', () => {
                const title = card.getAttribute('data-title');
                const description = card.getAttribute('data-description');
                
                modalTitle.textContent = title;
                modalDescription.textContent = description;
                modal.style.display = 'block';
            });
        }
    });

    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // ===================================
    // 2. Animation du Compteur de Certificats
    // ===================================
    const counter = document.querySelector('.count-number');
    if (counter) {
        const target = +counter.getAttribute('data-target');
        let currentCount = 0;
        const duration = 1500; 
        const step = target / (duration / 10); 

        const countUp = () => {
            if (currentCount < target) {
                currentCount += step;
                counter.textContent = Math.min(Math.ceil(currentCount), target);
                requestAnimationFrame(countUp);
            } else {
                counter.textContent = target; 
            }
        };
        
        setTimeout(countUp, 500);
    }
});