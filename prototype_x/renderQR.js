import { buildUrl } from "./utils/build_url";

export function renderQR() {
    const container = document.getElementById('qrcode');
    const SITE_URL = 'https://qrcode-attendance-psi.vercel.app/';
    
    container.innerHTML = '';
    qr = new QRCode(container, {
        text: buildUrl(SITE_URL),
        width: 380,
        height: 380,
        colorDark: '#0b0c14',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
    });
}