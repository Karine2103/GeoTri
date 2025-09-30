document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('feedback-form');
    const confirmationMessage = document.getElementById('confirmation-message');
    const submitButton = form.querySelector('button[type="submit"]');
    const starsContainer = document.querySelector('.stars-container');
    const currentRatingSpan = document.getElementById('current-rating');
    const ratingInput = document.getElementById('rating');

    function createStars() {
        starsContainer.innerHTML = '';
        
        for (let i = 1; i <= 10; i++) {
            const star = document.createElement('span');
            star.className = 'star';
            star.innerHTML = '★';
            star.dataset.value = i;
            
            star.addEventListener('click', function() {
                setRating(i);
            });
            
            star.addEventListener('mouseenter', function() {
                highlightStars(i);
            });
            
            starsContainer.appendChild(star);
        }
        
        starsContainer.addEventListener('mouseleave', function() {
            highlightStars(parseInt(ratingInput.value));
        });
    }

    function setRating(value) {
        ratingInput.value = value;
        currentRatingSpan.textContent = value;
        highlightStars(value);
      
        ratingInput.setCustomValidity('');
    }
    function highlightStars(value) {
        const stars = document.querySelectorAll('.star');
        
        stars.forEach((star, index) => {
            const starValue = index + 1;
            
            if (starValue <= value) {
                star.classList.add('active');
                star.classList.remove('half-active');
            } else {
                star.classList.remove('active');
                star.classList.remove('half-active');
            }
        });
    }
    form.addEventListener('submit', function(e) {

        if (parseInt(ratingInput.value) === 0) {
            e.preventDefault();
            ratingInput.setCustomValidity('Por favor, avalie nosso site com pelo menos 1 estrela');
            ratingInput.reportValidity();
            return;
        }
        
        e.preventDefault();
        
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Enviando...';
        submitButton.disabled = true;
        
        setTimeout(function() {
        
            confirmationMessage.classList.remove('hidden');
            
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            form.reset();
            
            setRating(0);
            currentRatingSpan.textContent = '0';
            
            confirmationMessage.scrollIntoView({ 
                behavior: 'smooth',
                block: 'center'
            });
            
            setTimeout(function() {
                confirmationMessage.classList.add('hidden');
            }, 5000); 
            
        }, 1500); 
    });

    createStars();
    
    ratingInput.addEventListener('invalid', function() {
        if (this.validity.valueMissing) {
            this.setCustomValidity('Por favor, avalie nosso site com pelo menos 1 estrela');
        }
    });
});