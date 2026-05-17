// Function to handle the sound and visual feedback
function playSound(key) {
    // Select the audio element using the semantic data-key
    const audio = document.querySelector(`audio[data-key="${key}"]`);
    
    // Select the 'li' element (the list item) instead of a generic div
    const keyItem = document.querySelector(`li[data-key="${key}"]`);

    // Guard Clause: Exit if the key pressed doesn't have an audio file
    if (!audio) return;

    // --- ADDED SNIPPET START --- prevent sounds from overlapping
    // Stop any audio that is currently playing
    document.querySelectorAll('audio').forEach(s => {
        s.pause();
        s.currentTime = 0;
    });
    // --- ADDED SNIPPET END ---

    // Reset and Play
    audio.currentTime = 0;
    audio.play();

    // Visual State: Update the list item
    keyItem.classList.add('playing');

    // Remove the class after the transition
    setTimeout(function() {
        keyItem.classList.remove('playing');
    }, 100);
}

// Attach the listener to the window
window.addEventListener('keydown', function(event) {
    playSound(event.key.toLowerCase());
});

// Attach click listener to the key list
document.querySelector('.keys').addEventListener('click', function(event) {
    const keyItem = event.target.closest('li[data-key]');
    if (!keyItem) return;
    playSound(keyItem.dataset.key);
});

