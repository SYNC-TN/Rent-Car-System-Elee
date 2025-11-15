let currentSlide = 1;
const totalSlides = 12;
let quizScore = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateSlideCounter();
    updateProgressBar();
    
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            previousSlide();
        }
    });
    
    // Add touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide();
        }
        if (touchEndX > touchStartX + 50) {
            previousSlide();
        }
    }
});

function nextSlide() {
    if (currentSlide < totalSlides) {
        const currentSlideElement = document.querySelector(`.slide[data-slide="${currentSlide}"]`);
        currentSlideElement.classList.remove('active');
        
        currentSlide++;
        
        const nextSlideElement = document.querySelector(`.slide[data-slide="${currentSlide}"]`);
        nextSlideElement.classList.add('active');
        
        updateSlideCounter();
        updateProgressBar();
        playSlideAnimation();
    }
}

function previousSlide() {
    if (currentSlide > 1) {
        const currentSlideElement = document.querySelector(`.slide[data-slide="${currentSlide}"]`);
        currentSlideElement.classList.remove('active');
        
        currentSlide--;
        
        const prevSlideElement = document.querySelector(`.slide[data-slide="${currentSlide}"]`);
        prevSlideElement.classList.add('active');
        
        updateSlideCounter();
        updateProgressBar();
        playSlideAnimation();
    }
}

function updateSlideCounter() {
    document.getElementById('current-slide').textContent = currentSlide;
    document.getElementById('total-slides').textContent = totalSlides;
}

function updateProgressBar() {
    const progress = (currentSlide / totalSlides) * 100;
    document.getElementById('progress').style.width = progress + '%';
}

function playSlideAnimation() {
    const activeSlide = document.querySelector('.slide.active');
    activeSlide.style.animation = 'none';
    setTimeout(() => {
        activeSlide.style.animation = '';
    }, 10);
}

// Quiz functionality
function checkAnswer(button, isCorrect) {
    const allOptions = document.querySelectorAll('.quiz-option');
    const feedback = document.getElementById('quiz-feedback');
    
    // Disable all buttons
    allOptions.forEach(option => {
        option.disabled = true;
    });
    
    // Mark the clicked button
    if (isCorrect) {
        button.classList.add('correct');
        feedback.textContent = '🎉 Correct! VP Media is indeed responsible for social media and viral content!';
        feedback.classList.add('show', 'correct');
        quizScore = 1;
    } else {
        button.classList.add('incorrect');
        feedback.textContent = '❌ Not quite! The correct answer is VP Media - they\'re the wizards behind our viral posts!';
        feedback.classList.add('show', 'incorrect');
        
        // Highlight the correct answer
        allOptions.forEach(option => {
            if (option.textContent === 'VP Media') {
                option.classList.add('correct');
            }
        });
    }
    
    // Update score
    document.getElementById('score').textContent = quizScore;
    
    // Auto advance after 3 seconds
    setTimeout(() => {
        nextSlide();
    }, 3000);
}

// Department button interactions
document.addEventListener('DOMContentLoaded', () => {
    const deptButtons = document.querySelectorAll('.dept-btn');
    deptButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Create a fun animation
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
                showJoinMessage(button.textContent);
            }, 100);
        });
    });
});

function showJoinMessage(department) {
    // Create a temporary message
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 30px 50px;
        border-radius: 20px;
        font-size: 24px;
        font-weight: 600;
        z-index: 10000;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: fadeIn 0.3s ease-out;
    `;
    message.textContent = `Great choice! We'd love to have you in ${department}! 🎉`;
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(message);
        }, 300);
    }, 2000);
}

// Add some interactive effects to team cards
document.addEventListener('DOMContentLoaded', () => {
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach(card => {
        card.addEventListener('click', () => {
            card.style.transform = 'scale(1.05) rotate(2deg)';
            setTimeout(() => {
                card.style.transform = '';
            }, 300);
        });
    });
});

// Timeline animation on scroll into view
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const timelineItems = entry.target.querySelectorAll('.timeline-item');
            timelineItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, index * 200);
            });
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const timeline = document.querySelector('.timeline');
    if (timeline) {
        const timelineItems = timeline.querySelectorAll('.timeline-item');
        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-50px)';
            item.style.transition = 'all 0.5s ease-out';
        });
        observer.observe(timeline);
    }
});

// Add confetti effect for the final slide
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#ffeaa7', '#fdcb6e', '#00b894', '#00cec9'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}%;
            opacity: ${Math.random()};
            transform: rotate(${Math.random() * 360}deg);
            animation: fall ${2 + Math.random() * 3}s linear;
            z-index: 10000;
            pointer-events: none;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            document.body.removeChild(confetti);
        }, 5000);
    }
}

// Add CSS for confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Trigger confetti on last slide
const slideObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target.classList.contains('active') && 
            mutation.target.getAttribute('data-slide') === '12') {
            setTimeout(createConfetti, 500);
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => {
        slideObserver.observe(slide, { attributes: true, attributeFilter: ['class'] });
    });
});

// Add sound effects (optional - can be enabled if audio files are added)
function playSound(soundType) {
    // Placeholder for sound effects
    // You can add actual audio files and play them here
    console.log(`Playing ${soundType} sound`);
}

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 40px 60px;
        border-radius: 20px;
        font-size: 28px;
        font-weight: 700;
        z-index: 10000;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        text-align: center;
    `;
    message.innerHTML = '🎮 Easter Egg Found!<br>You\'re a true club legend! 🏆';
    document.body.appendChild(message);
    
    createConfetti();
    
    setTimeout(() => {
        document.body.removeChild(message);
    }, 3000);
}
