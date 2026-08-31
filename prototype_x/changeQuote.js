export function changeQuote(quotes){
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