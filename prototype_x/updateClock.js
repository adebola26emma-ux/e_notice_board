import { formatTime } from "./formatTime";

export function updateClock() {
    const LEARNING_HOURS_START = 11; // 24hr clock: switches views at 11:00 AM exactly
    let learningHoursActive = null;
    const now = new Date();
    const timeStr = formatTime(now);

    document.getElementById('currentTime').textContent = `Current Time: ${timeStr}`;
    document.getElementById('bigClock').textContent = timeStr;

    const shouldShowLearningHours = now.getHours() >= LEARNING_HOURS_START;
    if (shouldShowLearningHours !== learningHoursActive) {
        learningHoursActive = shouldShowLearningHours;
        document.getElementById('pageTitle').textContent =
        shouldShowLearningHours ? 'Learning Hours' : 'Clock In';
        document.getElementById('clockInView').classList.toggle('hidden', shouldShowLearningHours);
        document.getElementById('learningHoursView').classList.toggle('hidden', !shouldShowLearningHours);
    }
}