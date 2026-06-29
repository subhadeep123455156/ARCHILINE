const slides = document.querySelectorAll('.testimonial-slide');
let current = 0;

// stars generator (HTML driven)
document.querySelectorAll('.stars').forEach(starBox => {
    const count = starBox.dataset.stars;
    for (let i = 0; i < count; i++) {
        const img = document.createElement('img');
        img.src = './images/Star (1).png';
        img.style.width = '35px';
        starBox.appendChild(img);
    }
});

function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    slides[index].classList.add('active');
}

document.addEventListener('click', e => {
    if (e.target.classList.contains('next')) {
        current = (current + 1) % slides.length;
        showSlide(current);
    }

    if (e.target.classList.contains('prev')) {
        current = (current - 1 + slides.length) % slides.length;
        showSlide(current);
    }
});