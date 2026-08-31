import { REFRESH_SECONDS } from "./CONSTANTS.js";
import { StateManager } from "./statemanager.js";

const app = new StateManager(REFRESH_SECONDS, null, [["The secret of getting ahead is getting started.", "Mark Twain"]])
app.getQuotes()
setInterval(()=>{app.tick()}, 1000)