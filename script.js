// Memory Lane - Personalized for Caty

let currentStep = 'landing';

const state = {
    boy: "Iván",
    girl: "Caty",
    duration: "8 Meses",
    moments: [
        { title: "El Comienzo", text: "Hace 8 meses, algo cambió. No sabía que conocerte traería tanta luz.", icon: "✨" },
        { title: "Lo Bueno", text: "Risas, salidas y esos momentos donde el tiempo se detiene.", icon: "☀️" },
        { title: "Lo Difícil", text: "Hubo días grises, pero nos enseñaron a ser más fuertes juntos.", icon: "🌧️" },
        { title: "El Apoyo", text: "Siempre estuviste ahí. Siempre estuvimos para apoyarnos.", icon: "🤝" }
    ],
    reasons: [
        "Por la forma en que me haces ver el mundo.",
        "Por tu apoyo incondicional en las malas.",
        "Por cada lección que hemos aprendido juntos.",
        "Porque 8 meses son solo el comienzo.",
        "Porque eres única, Caty."
    ]
};

const icons = {
    heart: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="text-rose-500"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
    arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`,
    star: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-amber-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
};

// Utils
function moveButton() {
    const btn = document.getElementById('noBtn');
    if (!btn) return;
    const x = Math.random() * (window.innerWidth - btn.offsetWidth);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight);
    btn.style.position = 'absolute';
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
}

// Templates
const templates = {
    landing: () => `
        <div class="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
            <div class="absolute inset-0 z-0 opacity-30">
                <div class="absolute top-10 left-10 animate-float">${icons.heart}</div>
                <div class="absolute bottom-20 right-20 animate-float" style="animation-delay: 2s;">${icons.heart}</div>
                <div class="absolute top-1/2 left-1/4 animate-float" style="animation-delay: 4s; opacity: 0.5;">${icons.heart}</div>
            </div>

            <div class="glass-card p-8 md:p-12 max-w-lg w-full text-center relative z-10 fade-in">
                <div class="inline-block p-3 rounded-full bg-rose-100 mb-6 animate-heartbeat">
                    <span class="text-3xl">💌</span>
                </div>
                <h1 class="font-title text-4xl md:text-5xl font-bold text-rose-600 mb-2">Hola, ${state.girl}</h1>
                <p class="font-handwritten text-2xl text-stone-500 mb-8">Hay una historia que quiero contarte...</p>

                <div class="border-t border-b border-rose-100 py-6 my-6 space-y-2">
                    <p class="text-sm uppercase tracking-widest text-stone-400 font-bold">Protagonistas</p>
                    <div class="flex items-center justify-center gap-4 text-xl font-title font-bold text-stone-700">
                        <span>${state.boy}</span>
                        <span class="text-rose-400">&</span>
                        <span>${state.girl}</span>
                    </div>
                </div>

                <button onclick="navigateTo('story')" class="btn-primary w-full py-4 rounded-xl font-bold uppercase tracking-wide flex items-center justify-center gap-2 group">
                    Comenzar Historia
                    <span class="group-hover:translate-x-1 transition-transform">${icons.arrowRight}</span>
                </button>
            </div>
        </div>
    `,

    story: () => `
        <div class="min-h-screen bg-rose-50/50 p-4 md:p-8">
            <div class="max-w-2xl mx-auto space-y-8 pb-20 fade-in">
                <div class="text-center py-8">
                    <h2 class="font-title text-3xl md:text-4xl text-rose-700 mb-2">${state.duration} de Nosotros</h2>
                    <p class="text-stone-500">Un viaje de buenos y malos momentos.</p>
                </div>

                <div class="relative timeline-container pl-8 md:pl-0 space-y-12">
                    ${state.moments.map((moment, index) => `
                        <div class="relative md:flex items-center justify-between group ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}">
                            <div class="hidden md:block w-5/12"></div>
                            <div class="absolute left-[-29px] md:left-1/2 md:-ml-[20px] w-10 h-10 bg-white border-4 border-rose-200 rounded-full flex items-center justify-center z-10 shadow-md text-xl">
                                ${moment.icon}
                            </div>
                            <div class="glass-card p-6 md:w-5/12 hover:scale-[1.02] transition-transform duration-300">
                                <h3 class="font-title text-xl font-bold text-rose-600 mb-2">${moment.title}</h3>
                                <p class="text-stone-600 leading-relaxed">${moment.text}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="text-center pt-12">
                     <button onclick="navigateTo('special')" class="btn-primary px-8 py-3 rounded-full font-bold shadow-lg delay-700 fade-in">
                        Siguiente Capítulo
                    </button>
                </div>
            </div>
        </div>
    `,

    special: () => `
        <div class="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-rose-50 to-white">
            <div class="glass-card max-w-4xl w-full flex flex-col md:flex-row overflow-hidden shadow-2xl fade-in">
                <div class="md:w-1/2 bg-stone-200 relative min-h-[300px]">
                    <img src="imagen_.png" class="absolute inset-0 w-full h-full object-cover  hover:grayscale-0 transition-all duration-700" alt="Special memory">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                        <p class="text-white font-handwritten text-3xl">Eres única...</p>
                    </div>
                </div>
                <div class="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <h2 class="font-title text-3xl font-bold text-stone-800 mb-6">Lo que he aprendido contigo</h2>
                    <ul class="space-y-4">
                         ${state.reasons.map(reason => `
                            <li class="flex items-start gap-3">
                                <span class="text-rose-400 mt-1">${icons.star}</span>
                                <span class="text-stone-600">${reason}</span>
                            </li>
                        `).join('')}
                    </ul>
                    <div class="mt-8 pt-6 border-t border-stone-100">
                        <p class="text-sm text-stone-400 italic mb-6">"Gracias por 8 meses de lecciones y amor."</p>
                        <button onclick="navigateTo('proposal')" class="btn-primary w-full py-3 rounded-lg font-bold">
                            Siguiente Capítulo...
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `,

    proposal: () => `
        <div class="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-rose-50 overflow-hidden relative fade-in">
             <div class="absolute top-0 left-0 w-full h-full pointer-events-none opacity-50">
                <div class="absolute top-10 left-10 w-32 h-32 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
                <div class="absolute top-0 right-10 w-32 h-32 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-float" style="animation-delay: 2s"></div>
                <div class="absolute bottom-20 left-20 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-float" style="animation-delay: 4s"></div>
             </div>

            <div class="glass-card p-10 md:p-16 rounded-3xl relative z-10 max-w-2xl w-full border-2 border-white/50">
                <p class="font-handwritten text-3xl text-stone-500 mb-4">Caty...</p>
                <h1 class="font-title text-4xl md:text-6xl font-bold text-stone-800 mb-8 leading-tight">
                    ¿Quieres ser mi <span class="text-rose-600 block mt-2">San Valentín?</span>
                </h1>
                
                <div class="flex flex-col md:flex-row gap-4 justify-center items-center mt-12">
                    <button onclick="navigateTo('accepted')" class="btn-primary px-12 py-4 rounded-full text-xl font-bold shadow-xl hover:scale-110 transition-transform">
                        ¡SÍ, QUIERO! 💖
                    </button>
                    <button id="noBtn" onmouseover="moveButton()" onclick="moveButton()" class="no-btn bg-white text-stone-400 border border-stone-200 px-8 py-4 rounded-full font-bold hover:bg-stone-50">
                        No, gracias
                    </button>
                </div>
            </div>
        </div>
    `,

    accepted: () => `
        <div class="min-h-screen flex items-center justify-center p-4 bg-rose-600 relative overflow-hidden fade-in text-white">
            <canvas id="confetti" class="absolute inset-0 pointer-events-none"></canvas>
            
            <div class="text-center z-10 space-y-8">
                <div class="animate-heartbeat text-8xl md:text-9xl mb-4">💖</div>
                <h1 class="font-title text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">¡Sabía que dirías que sí!</h1>
                <p class="font-handwritten text-3xl opacity-90">Te quiero, Caty.</p>
                <p class="text-rose-200 uppercase tracking-widest text-sm font-bold mt-8">Feliz San Valentín</p>
            </div>
        </div>
    `
};

function render() {
    const app = document.getElementById('app');
    if (!app) return;
    app.innerHTML = templates[currentStep]();

    // Scroll to top
    window.scrollTo(0, 0);

    // If accepted page, trigger confetti (simple simulation for vanilla js)
    if (currentStep === 'accepted') {
        startConfetti();
    }
}

function startConfetti() {
    // Simple visual flair since we don't have a confetti library imported
    const colors = ['#ffffff', '#ffccd5', '#ffe4e6'];
    const container = document.querySelector('.min-h-screen');

    for (let i = 0; i < 50; i++) {
        const el = document.createElement('div');
        el.innerText = '❤️';
        el.style.position = 'absolute';
        el.style.left = Math.random() * 100 + 'vw';
        el.style.top = -10 + 'px';
        el.style.fontSize = (Math.random() * 20 + 10) + 'px';
        el.style.animation = `float ${Math.random() * 3 + 2}s linear infinite`;
        container.appendChild(el);
    }
}

// Global navigation
window.navigateTo = (step) => {
    currentStep = step;
    render();
};

window.moveButton = moveButton;

// Music Logic
const audio = new Audio('audio.mp3');
audio.loop = true;
let isPlaying = false;

function toggleMusic() {
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
        document.getElementById('musicBtn').innerHTML = '🔇';
    } else {
        audio.play().catch(e => console.log("Audio play failed:", e));
        isPlaying = true;
        document.getElementById('musicBtn').innerHTML = '🎵';
    }
}

function startMusic() {
    if (!isPlaying) {
        audio.play().then(() => {
            isPlaying = true;
            document.getElementById('musicBtn').innerHTML = '🎵';
        }).catch(e => console.log("Audio play failed:", e));
    }
}

// Add music button to DOM
function addMusicButton() {
    const btn = document.createElement('button');
    btn.id = 'musicBtn';
    btn.className = 'fixed top-4 right-4 z-50 bg-white/80 backdrop-blur rounded-full w-10 h-10 flex items-center justify-center shadow-lg border border-stone-200 text-xl hover:scale-110 transition-transform cursor-pointer';
    btn.innerHTML = '🔇';
    btn.onclick = toggleMusic;
    document.body.appendChild(btn);
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    render();
    addMusicButton();

    // Attempt play on click anywhere if not playing
    document.body.addEventListener('click', () => {
        if (!isPlaying) {
            startMusic();
        }
    }, { once: true });
});

