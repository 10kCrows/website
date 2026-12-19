const btn = document.getElementById('sound-btn')
const rain = document.getElementById('rain-sound')
const fishtank = document.getElementById('fishtank-sound')


btn.addEventListener("click", () => {
    rain.play();
    fishtank.play();
    // btn.style.display = 'none';
})

rain.volume = 0.1;
fishtank.volume = 0.3;