// Pre-set options in a constant array
const optionsList = ["Hey you! I just wanted you to know you're incredible. ", "You rock!", "Your amazing!", "You are perfect in your own speciel ways!", "You work SO hard, and we're all proud of you! Good Job!", "You are super cool, no matter what anyone says!", "theres always someone who loves you. remember that!", "I hope your doing well!", "Please know that the world is better with you in it!"];

// Function to pick and display a random option
function pickRandomOption() {
    // Generate a random index based on the array length
    const randomIndex = Math.floor(Math.random() * optionsList.length);
    
    // Get the randomly selected option
    const randomOption = optionsList[randomIndex];
    
    // Display the result in the HTML element with id="result"
    document.getElementById("result").innerHTML = randomOption;
}

// Pre-set options in a constant array
const adviceList = ["Take a deep breath.", "Try again!", "Take a break.", "Take a breath and remember, we're all proud of you! Good Job!", "Read a book!", "Touch some grass.", "Play a fun game with freinds!", "Hang out with the ones you love."];

function pickRandomAdvice() {
    const randomIndex = Math.floor(Math.random() * adviceList.length);
    
    // 1. Make sure this says adviceList
    const randomAdvice = adviceList[randomIndex]; 
    
    // 2. Make sure this says randomAdvice
    document.getElementById("resultadvice").innerHTML = randomAdvice;
}

const memeList = ["./images (5).jpeg", "./spidermanmeme1.jpeg", "./Spidermanmeme2.jpeg"]; // Put your filenames here!

function pickRandomMeme() {
    const randomIndex = Math.floor(Math.random() * memeList.length);
    const randomMeme = memeList[randomIndex];
    
    // This updates the 'src' of an image tag instead of the text
    document.getElementById("meme-display").src = "./" + randomMeme;
    document.getElementById("meme-display").style.display = "block"; // Shows it once clicked
}


let currentMood = 'neutral';

// This runs when an emoji is clicked
function setMood(mood) {
    currentMood = mood;
    // 1. Hide the popup
    document.getElementById('mood-modal').style.display = 'none';
    
    // 2. Start the music automatically
    const audio = document.getElementById('lofi-audio');
    audio.play();
    document.getElementById('music-btn').innerHTML = "⏸ Pause Lofi";

    // 3. Update the text area to show it worked
    document.getElementById('result').innerHTML = "Mood set to " + mood + "! Click for a compliment.";
}

// This handles the manual Play/Pause button
function toggleMusic() {
    const audio = document.getElementById('lofi-audio');
    const btn = document.getElementById('music-btn');
    if (audio.paused) {
        audio.play();
        btn.innerHTML = "⏸ Pause Lofi";
    } else {
        audio.pause();
        btn.innerHTML = "🎵 Play Lofi Beats";
    }
}



