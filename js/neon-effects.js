(function() {
    const hackerCSS = `
        @import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;700&display=swap');
        body { 
            position: relative; overflow-x: hidden; 
            background-color: #020202 !important; color: #00ff41 !important;
            font-family: 'Roboto Mono', monospace !important;
        }
        body::after {
            content: " "; position: fixed; inset: 0;
            background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.3) 50%);
            z-index: 10000; background-size: 100% 4px;
            pointer-events: none; opacity: 0.4;
        }
        .glass-card {
            background: rgba(0, 12, 2, 0.88) !important;
            border: 1px solid #00ff41 !important;
            box-shadow: 0 0 15px rgba(0, 255, 65, 0.15) !important;
        }
        .btn-primary {
            background: #002b00 !important; border: 1px solid #00ff41 !important;
            color: #00ff41 !important; font-weight: bold; transition: all 0.2s;
        }
        .btn-primary:hover { background: #00ff41 !important; color: #000 !important; box-shadow: 0 0 15px #00ff41; }
        #matrixCanvas { position: fixed; inset: 0; z-index: -3; opacity: 0.12; pointer-events: none; }
    `;
    const style = document.createElement('style'); style.innerHTML = hackerCSS; document.head.appendChild(style);

    document.addEventListener('DOMContentLoaded', () => {
        const canvas = document.createElement('canvas'); canvas.id = 'matrixCanvas'; document.body.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        let w = canvas.width = window.innerWidth, h = canvas.height = window.innerHeight;
        const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ☣☠⚡";
        const fontSize = 14, cols = w / fontSize, drops = Array(Math.floor(cols)).fill(1);
        function draw() {
            ctx.fillStyle = "rgba(2, 2, 2, 0.05)"; ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = "#00ff41"; ctx.font = fontSize + "px monospace";
            drops.forEach((y, i) => {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, y * fontSize);
                if (y * fontSize > h && Math.random() > 0.975) drops[i] = 0; drops[i]++;
            });
        }
        setInterval(draw, 40);
        window.addEventListener('resize', () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });
    });
})();