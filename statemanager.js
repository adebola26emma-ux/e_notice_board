import { SITE_URL, LEARNING_HOURS_START, MILLISECONDS, REFRESH_SECONDS, QUOTES_URL, CLOCKIN_START, CLOCKOUT_START, NIGHT_START } from "./CONSTANTS.js";
import { formatTime } from "./utils/time_formatter.js";

export class StateManager {
    constructor(secondsLeft, qr, quotes) {
        this.secondsLeft = secondsLeft;
        this.qr = qr;
        this.quotes = quotes;
    }

    async getQuotes() {
        const response = await fetch(QUOTES_URL);
        this.quotes = await response.json() 
        setInterval(this.changeQuote(this.quotes), 20000)
        this.renderQR(SITE_URL)
    }

    changeQuote(quotes) {
        const x = quotes[Math.floor(Math.random() * quotes.length)];
        [['quote', 'speaker']].forEach(([qId, sId]) => {
            const q = document.getElementById(qId);
            const s = document.getElementById(sId);
            if (!q || !s) return;
            q.classList.remove("slide");
            s.classList.remove("slide");
            void q.offsetWidth;
            q.textContent = '"' + x[0] + '"';
            s.textContent = "— " + x[1];
            q.classList.add("slide");
            setTimeout(() => s.classList.add("slide"), 140);
        });
    }

    updateClock() {
        const now = new Date()
        const timeStr = formatTime(now);

        document.getElementById('currentTime').textContent = `Current Time: ${timeStr}`;
        document.getElementById('bigClock').textContent = timeStr;
        this.updateView()
    }

    clockinview() {
        document.getElementById('pageTitle').textContent = `Clock In`
        document.getElementById('clockInView').classList.remove('hidden')
        document.getElementById('learningHoursView').classList.add('hidden')
    }
    learningview() {
        document.getElementById('pageTitle').textContent = `Learning Hours`
        document.getElementById('clockInView').classList.add('hidden')
        document.getElementById('learningHoursView').classList.remove('hidden')
        document.getElementById('next-note').textContent = `Next clock out opens at ${CLOCKOUT_START-12}:00 PM`
    }
    clockoutview() {
        document.getElementById('pageTitle').textContent = `Clock Out`
        document.getElementById('clockInView').classList.remove('hidden')
        document.getElementById('learningHoursView').classList.add('hidden')
    }
    nightview() {
        document.getElementById('pageTitle').textContent = `Night Time`
        document.getElementById('clockInView').classList.add('hidden')
        document.getElementById('learningHoursView').classList.remove('hidden')
        document.getElementById('next-note').textContent = `Next clock in opens at ${CLOCKIN_START}:00 PM`
    }

    updateView() {
        const now = new Date()
        if (now.getHours() < LEARNING_HOURS_START) {
            console.log(now.getHours())
            this.clockinview()
        }
        else if (now.getHours() < CLOCKOUT_START) {
            console.log(now.getHours())
            this.learningview()
        }
        else if (now.getHours() < NIGHT_START) {
            console.log(now.getHours())
            this.clockoutview()
        }
        else if ((now.getHours() >= NIGHT_START) || (now.getHours() < CLOCKIN_START)) {
            console.log(now.getHours())
            this.nightview()
        }
    }

    renderQR(URL) {
        const container = document.getElementById('qrcode');
        container.innerHTML = '';
        this.qr = new QRCode(container, {
            text: `${SITE_URL}?t=${Date.now()}`,
            width: 380,
            height: 380,
            colorDark: '#0b0c14',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.M
        });
    }

    changeQR() {
        if (this.secondsLeft <= 0) {
            this.secondsLeft = REFRESH_SECONDS;
            this.renderQR(SITE_URL)
        }
    }

    tick(){
        this.secondsLeft -= 1;
        this.changeQR()
        this.updateProgressBar()
        this.updateClock()
    }

    updateProgressBar() {
        document.getElementById('refreshNote').textContent =
            `Refreshes in ${this.secondsLeft} second${this.secondsLeft === 1 ? '' : 's'}`;
        document.getElementById('progressBar').style.width =
            `${(this.secondsLeft / REFRESH_SECONDS) * 100}%`;
    }
}