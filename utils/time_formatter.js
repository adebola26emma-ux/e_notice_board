export function formatTime(now) {
    function pad(n) { return n.toString().padStart(2, '0'); }
    let hours = now.getHours();
    const minutes = pad(now.getMinutes());
    const seconds = pad(now.getSeconds());
    const ampm = hours >= 12 ? 'PM' : 'AM';
    return `${pad(hours)}:${minutes}:${seconds}`;
}