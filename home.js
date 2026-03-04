const prevArrow = document.getElementById('prev-arrow');
const nextArrow = document.getElementById('next-arrow');
const venueDisplay = document.querySelector('.venuecard-display');

// Ensure the cards start from the first one on page load
window.onload = function() {
    venueDisplay.scrollLeft = 0; // Start from the first card
    updateArrows();
};

// Get the width of one card (including the gap)
const cardWidth = document.querySelector('.venue-card').offsetWidth + 10;

let maxScrollLeft = venueDisplay.scrollWidth - venueDisplay.clientWidth;

nextArrow.addEventListener('click', function() {
    venueDisplay.scrollBy({ left: cardWidth * 3, behavior: 'smooth' });
    updateArrows();
});

prevArrow.addEventListener('click', function() {
    venueDisplay.scrollBy({ left: -(cardWidth * 3), behavior: 'smooth' });
    updateArrows();
});

// Event listener for scroll to update arrow visibility
venueDisplay.addEventListener('scroll', updateArrows);

// Two-finger touchpad scroll event listener (using the 'wheel' event)
venueDisplay.addEventListener('wheel', function(e) {
    e.preventDefault();  // Prevent default vertical scrolling

    // If deltaX is present, use it directly for horizontal scroll (natural two-finger swipe)
    // Otherwise, use deltaY to simulate horizontal scroll from vertical swipe
    let scrollAmount = e.deltaY !== 0 ? e.deltaY : e.deltaX;

    venueDisplay.scrollBy({
        left: scrollAmount,  // Use deltaY or deltaX depending on available value
        behavior: 'smooth'
    });
});

// Update arrows based on scroll position
function updateArrows() {
    maxScrollLeft = venueDisplay.scrollWidth - venueDisplay.clientWidth; // Recalculate

    if (venueDisplay.scrollLeft <= 0) {
        prevArrow.classList.add('disabled');
    } else {
        prevArrow.classList.remove('disabled');
    }

    if (venueDisplay.scrollLeft >= maxScrollLeft) {
        nextArrow.classList.add('disabled');
    } else {
        nextArrow.classList.remove('disabled');
    }
}

// Adjust max scroll on window resize
window.addEventListener('resize', function() {
    maxScrollLeft = venueDisplay.scrollWidth - venueDisplay.clientWidth;
    updateArrows();
});