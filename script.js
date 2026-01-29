let hour = 0;
let minute = 0;
let second = 0;
let millisecond = 0;
let cron;
let isRunning = false;

document.form_main.start.onclick = () => start();
document.form_main.pause.onclick = () => pause();
document.form_main.reset.onclick = () => reset();

function start() {
    if (!isRunning) {
        isRunning = true;
        cron = setInterval(() => { timer(); }, 10);
    }
}

function pause() {
    isRunning = false;
    clearInterval(cron);
}

function reset() {
    pause();
    hour = 0;
    minute = 0;
    second = 0;
    millisecond = 0;
    updateDisplay();
}

function timer() {
    if ((millisecond += 10) == 1000) {
        millisecond = 0;
        second++;
    }
    if (second == 60) {
        second = 0;
        minute++;
    }
    if (minute == 60) {
        minute = 0;
        hour++;
    }
    updateDisplay();
}

function updateDisplay() {
    document.getElementById('hour').innerText = formatTime(hour);
    document.getElementById('minute').innerText = formatTime(minute);
    document.getElementById('second').innerText = formatTime(second);
    document.getElementById('millisecond').innerText = formatMilliseconds(millisecond);
}

function formatTime(input) {
    return input > 10 ? input : `0${input}`;
}

function formatMilliseconds(input) {
    if (input < 10) return `00${input}`;
    if (input < 100) return `0${input}`;
    return input;
}
