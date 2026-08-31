import { changeQuote } from "./changeQuote";
import { GetQuotes } from "./Get_Quotes";
import { renderQR } from "./renderQR";
import { tick } from "./tick";

export default async function Process(){
    const REFRESH_SECONDS = 60;
    let secondsLeft = REFRESH_SECONDS;
    let qr = null;
    let quotes = [["The secret of getting ahead is getting started.", "Mark Twain"],["Success is the sum of small efforts, repeated day in and day out.", "Robert Collier"]]
    quotes = await GetQuotes()
    changeQuote(quotes);setInterval(changeQuote,20000);

    function pad(n) { return n.toString().padStart(2, '0'); }

     // tracks current view so we only toggle on change

    


    
    


    tick(REFRESH_SECONDS)
    updateClock();
    renderQR();
    document.getElementById('progressBar').style.width = '100%';
    setInterval(updateClock, 1000);
    setInterval(tick, 1000);
}
