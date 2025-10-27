document.addEventListener('DOMContentLoaded', () => {
    const confettiContainer = document.querySelector('.confetti-container');
    const popButton = document.getElementById('pop-button');
    const candleButton = document.getElementById('candle-button');
    const candles = document.querySelectorAll('.candle');
    const sendWishButton = document.getElementById('send-wish-button');
    const wishesDisplay = document.getElementById('wishes-display');

    // --- 1. Confetti Animation Function ---
    const createConfetti = () => {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's'; // 2 to 5 seconds
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.2})`; // Scale 0.2 to 1.0
        confettiContainer.appendChild(confetti);

        // Remove the element after it falls
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    };

    // Continuous confetti when page loads
    const startConfetti = () => {
        setInterval(createConfetti, 100); // Launch a new confetti piece every 100ms
    };

    // --- 2. Party Popper Sound Effect (Optional) ---
    const playPartyPop = () => {
        // You would need an actual sound file (e.g., party_pop.mp3)
        // const popSound = new Audio('party_pop.mp3');
        // popSound.play();
    };

    // Attach confetti and sound to the initial button
    popButton.addEventListener('click', () => {
        startConfetti();
        playPartyPop();
        popButton.textContent = "Party On! 🎉";
        popButton.disabled = true; // Disable after one click
        // Optional: Start background music if you add it
        // document.getElementById('bday-music').play();
    });

    // --- 3. Cake Candle Interaction ---
    let candlesLit = true;

    candleButton.addEventListener('click', () => {
        if (candlesLit) {
            // Blow out the candles
            candles.forEach(candle => candle.classList.add('blown-out'));
            candleButton.textContent = "Click to Re-light Candles!";
            // Optional: Play a "blow" sound effect here
            
        } else {
            // Re-light the candles
            candles.forEach(candle => candle.classList.remove('blown-out'));
            candleButton.textContent = "Blow Out the Candles!";
            // Optional: Play a cheering sound effect here
        }
        candlesLit = !candlesLit;
    });

    // --- 4. Message Board Functionality ---
    const displayWish = (name, wish) => {
        const wishCard = document.createElement('div');
        wishCard.classList.add('wish-card');
        wishCard.innerHTML = `
            <strong>${name || 'Anonymous Friend'} says:</strong>
            <p>${wish}</p>
        `;
        // Add new wishes to the top
        wishesDisplay.prepend(wishCard);
    };

    sendWishButton.addEventListener('click', () => {
        const nameInput = document.getElementById('wish-name');
        const wishInput = document.getElementById('wish-text');

        const name = nameInput.value.trim();
        const wish = wishInput.value.trim();

        if (wish) {
            displayWish(name, wish);
            
            // Clear inputs after sending
            nameInput.value = '';
            wishInput.value = '';
        } else {
            alert('Please write a birthday wish before sending!');
        }
    });

    // Add a few default wishes for a lively start
    displayWish("The Party Crew", "Wishing you the best year yet! Love and virtual hugs!");
});
