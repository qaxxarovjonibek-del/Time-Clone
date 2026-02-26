let defaultTime = 25 * 60;
let time = defaultTime;
let interval = null;
let isRunning = false;

function setTimer(minutes) {
    clearInterval(interval);
    defaultTime = minutes * 60;
    time = defaultTime;
    isRunning = false;
    document.getElementById("pauseBtn").textContent = "PAUSE";
    updateDisplay();
}

function startTimer() {
    if (!isRunning) {
        interval = setInterval(() => {
            if (time > 0) {
                time--;
                updateDisplay();
            } else {
                clearInterval(interval);
                isRunning = false;
                alert("Vaqt tugadi!");
            }
        }, 1000);
        isRunning = true;
    }
}

function pauseTimer() {
    if (isRunning) {
        clearInterval(interval);
        isRunning = false;
        document.getElementById("pauseBtn").textContent = "CONTINUE";
    } else {
        startTimer();
        document.getElementById("pauseBtn").textContent = "PAUSE";
    }
}

function resetTimer() {
    clearInterval(interval);
    time = defaultTime;
    isRunning = false;
    document.getElementById("pauseBtn").textContent = "PAUSE";
    updateDisplay();
}

function updateDisplay() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    document.getElementById("timer").textContent =
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}