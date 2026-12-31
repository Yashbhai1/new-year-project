
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const TIME_KEY = "savedMusicTime";
const PLAY_KEY = "musicWasPlaying";

// Restore music position
music.addEventListener("loadedmetadata", () => {
    const savedTime = Number(sessionStorage.getItem(TIME_KEY)) || 0;

    if (savedTime < music.duration) {
        music.currentTime = savedTime;
    }

    if (sessionStorage.getItem(PLAY_KEY) === "true") {
        music.play().then(() => {
            musicBtn.textContent = "⏸ Pause Music";
        }).catch(() => {
            musicBtn.textContent = "🎵 Play Music";
        });
    }
});

// Save current position
music.addEventListener("timeupdate", () => {
    sessionStorage.setItem(TIME_KEY, music.currentTime);
});

// Play / Pause
musicBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play().then(() => {
            sessionStorage.setItem(PLAY_KEY, "true");
            musicBtn.textContent = "⏸ Pause Music";
        });
    } else {
        music.pause();
        sessionStorage.setItem(PLAY_KEY, "false");
        musicBtn.textContent = "🎵 Play Music";
    }
});

// Save before navigating
window.addEventListener("pagehide", () => {
    sessionStorage.setItem(TIME_KEY, music.currentTime);
});


// Welcome screen music button
const enterButton = document.getElementById("enterWithMusic");
const welcomeScreen = document.getElementById("welcomeScreen");

if (enterButton && welcomeScreen) {
    enterButton.addEventListener("click", () => {

        music.play().then(() => {
            sessionStorage.setItem("musicWasPlaying", "true");

            if (musicBtn) {
                musicBtn.textContent = "⏸ Pause Music";
            }

            welcomeScreen.classList.add("hide");

        }).catch(error => {
            console.log("Music could not play:", error);
            enterButton.textContent = "Try Again 🎵";
        });

    });
}
