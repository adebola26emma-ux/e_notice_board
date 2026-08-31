export function formatTime(now) {
    let hours = now.getHours();
    const minutes = pad(now.getMinutes());
    const seconds = pad(now.getSeconds());
    const ampm = hours >= 12 ? 'PM' : 'AM';
    return `${pad(hours)}:${minutes}:${seconds}`;
}