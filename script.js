const pet = document.getElementById('web-pet');
let pos = 50; // percentage
let direction = 1;

// Make the demo pet interact slightly
function animatePet() {
    pos += 0.2 * direction;

    if (pos > 90) {
        direction = -1;
        pet.style.transform = "scaleX(1)"; // Flip
    } else if (pos < 10) {
        direction = 1;
        pet.style.transform = "scaleX(-1)"; // Face Right
    }

    pet.style.left = pos + '%';

    requestAnimationFrame(animatePet);
}

// Start visual demo
animatePet();

// Add smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
