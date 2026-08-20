const REFRESH_SECONDS = 60;
let secondsLeft = REFRESH_SECONDS;
let qr = null;
const quotes = [
    ["The secret of getting ahead is getting started.","Mark Twain"],
    ["Success is the sum of small efforts, repeated day in and day out.","Robert Collier"],
    ["It always seems impossible until it's done.","Nelson Mandela"],
    ["The future depends on what you do today.","Mahatma Gandhi"],
    ["Believe you can and you're halfway there.","Theodore Roosevelt"],
    ["Do what you can, with what you have, where you are.","Theodore Roosevelt"],
    ["Great things are done by a series of small things brought together.","Vincent van Gogh"],
    ["You miss 100% of the shots you don't take.","Wayne Gretzky"],
    ["The only way to do great work is to love what you do.","Steve Jobs"],
    ["Don't watch the clock; do what it does. Keep going.","Sam Levenson"],
    ["The harder I work, the luckier I get.","Gary Player"],
    ["Act as if what you do makes a difference. It does.","William James"],
    ["Start where you are. Use what you have. Do what you can.","Arthur Ashe"],
    ["Well done is better than well said.","Benjamin Franklin"],
    ["Energy and persistence conquer all things.","Benjamin Franklin"],
    ["You are never too old to set another goal or to dream a new dream.","C. S. Lewis"],
    ["Whether you think you can or you think you can't, you're right.","Henry Ford"],
    ["Quality is not an act, it is a habit.","Aristotle"],
    ["A journey of a thousand miles begins with a single step.","Lao Tzu"],
    ["Fall seven times, stand up eight.","Japanese Proverb"],
    ["If opportunity doesn't knock, build a door.","Milton Berle"],
    ["The best way out is always through.","Robert Frost"],
    ["Dream big and dare to fail.","Norman Vincent Peale"],
    ["Everything you've ever wanted is on the other side of fear.","George Addair"],
    ["Success is not final, failure is not fatal: it is the courage to continue that counts.","Winston Churchill"],
    ["The only limit to our realization of tomorrow is our doubts of today.","Franklin D. Roosevelt"],
    ["What you do every day matters more than what you do once in a while.","Gretchen Rubin"],
    ["Little by little, one travels far.","J. R. R. Tolkien"],
    ["If you can dream it, you can do it.","Walt Disney"],
    ["The way to get started is to quit talking and begin doing.","Walt Disney"]
    ["The best time to plant a tree was 20 years ago. The second best time is now.","Chinese Proverb"],
    ["What we think, we become.","Buddha"],
    ["It does not matter how slowly you go as long as you do not stop.","Confucius"],
    ["You must be the change you wish to see in the world.","Mahatma Gandhi"],
    ["The only impossible journey is the one you never begin.","Tony Robbins"],
    ["Perseverance is not a long race; it is many short races one after the other.","Walter Elliot"],
    ["Opportunities don't happen, you create them.","Chris Grosser"],
    ["Hard work beats talent when talent doesn't work hard.","Tim Notke"],
    ["The expert in anything was once a beginner.","Helen Hayes"],
    ["Discipline is the bridge between goals and accomplishment.","Jim Rohn"],
    ["Your limitation—it's only your imagination.","Unknown"],
    ["Push yourself, because no one else is going to do it for you.","Unknown"],
    ["Great things never come from comfort zones.","Unknown"],
    ["Dream it. Wish it. Do it.","Unknown"],
    ["Success doesn't just find you. You have to go out and get it.","Unknown"],
    ["The harder you work for something, the greater you'll feel when you achieve it.","Unknown"],
    ["Don't stop when you're tired. Stop when you're done.","Unknown"],
    ["Wake up with determination. Go to bed with satisfaction.","Unknown"],
    ["It's going to be hard, but hard does not mean impossible.","Unknown"],
    ["Little things make big days.","Unknown"],
    ["It's not whether you get knocked down, it's whether you get up.","Vince Lombardi"],
    ["If you want to lift yourself up, lift up someone else.","Booker T. Washington"],
    ["I find that the harder I work, the more luck I seem to have.","Thomas Jefferson"],
    ["Opportunities multiply as they are seized.","Sun Tzu"],
    ["The secret of change is to focus all of your energy not on fighting the old, but on building the new.","Socrates"],
    ["Motivation is what gets you started. Habit is what keeps you going.","Jim Ryun"],
    ["You don't have to be great to start, but you have to start to be great.","Zig Ziglar"],
    ["The difference between ordinary and extraordinary is that little extra.","Jimmy Johnson"],
    ["Do not wait to strike till the iron is hot; but make it hot by striking.","William Butler Yeats"],
    ["A river cuts through rock, not because of its power, but because of its persistence.","Jim Watkins"]
];

function changeQuote(){
    const x = quotes[Math.floor(Math.random() * quotes.length)];
    [['quote', 'speaker'], ['quote2', 'speaker2']].forEach(([qId, sId]) => {
        const q = document.getElementById(qId);
        const s = document.getElementById(sId);
        if (!q || !s) return;
        q.classList.remove("slide");
        s.classList.remove("slide");
        void q.offsetWidth;
        q.textContent = '"' + x[0] + '"';
        s.textContent = "— " + x[1];
        q.classList.add("slide");
        setTimeout(()=>s.classList.add("slide"),140);
    });
}
changeQuote();setInterval(changeQuote,10000);

function pad(n) { return n.toString().padStart(2, '0'); }

const LEARNING_HOURS_START = 11; // 24hr clock: switches views at 11:00 AM exactly
let learningHoursActive = null; // tracks current view so we only toggle on change

function formatTime(now) {
    let hours = now.getHours();
    const minutes = pad(now.getMinutes());
    const seconds = pad(now.getSeconds());
    const ampm = hours >= 12 ? 'PM' : 'AM';
    return `${pad(hours)}:${minutes}:${seconds}`;
}

function updateClock() {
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

const SITE_URL = 'https://qrcode-attendance-psi.vercel.app/';
function buildUrl() {
    // append a changing token so the QR pattern visibly refreshes,
    // while still resolving to the same site (query params are ignored by routing)
    return `${SITE_URL}?t=${Date.now()}`;
}

function renderQR() {
    const container = document.getElementById('qrcode');
    container.innerHTML = '';
    qr = new QRCode(container, {
        text: buildUrl(),
        width: 380,
        height: 380,
        colorDark: '#0b0c14',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
    });
}

function tick() {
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

updateClock();
renderQR();
document.getElementById('progressBar').style.width = '100%';
setInterval(updateClock, 1000);
setInterval(tick, 1000);