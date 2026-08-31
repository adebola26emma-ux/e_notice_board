export function tick(REFRESH_SECONDS) {
    secondsLeft -= 1;
    if (secondsLeft <= 0) {
        secondsLeft = REFRESH_SECONDS;
        renderQR();
    }
    document.getElementById('refreshNote').textContent =
        `Refreshes in ${secondsLeft} second${secondsLeft === 1 ? '' : 's'}`;
    document.getElementById('progressBar').style.width =
        `${(secondsLeft / REFRESH_SECONDS) * 100}%`;
}