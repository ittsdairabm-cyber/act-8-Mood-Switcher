// --- Configuració d’estats amb les teves imatges PNG ---
const MOODS = {
  // Estat inicial (pantalla de reinici) — ara mostra la imatge del collage
  initial: {
    label: '¿?',
    bodyClass: 'mood-initial font-happy',
    image: 'img/emojis.png',   // <- assegura't que el fitxer estigui a /img/emojis.png
    favicon: 'img/emojis.png'
  },
  happy: {
    label: 'feliç',
    bodyClass: 'mood-happy font-happy',
    image: 'img/feliz.png',
    favicon: 'img/feliz.png'
  },
  sad: {
    label: 'trist',
    bodyClass: 'mood-sad font-sad',
    image: 'img/triste.png',
    favicon: 'img/triste.png'
  },
  angry: {
    label: 'enfadat',
    bodyClass: 'mood-angry font-angry',
    image: 'img/enfadado.png',
    favicon: 'img/enfadado.png'
  },
  chill: {
    label: 'relaxat',
    bodyClass: 'mood-chill font-chill',
    image: 'img/relajado.png',
    favicon: 'img/relajado.png'
  }
};

const STORAGE_KEY = 'lastMood';

// Elements
const moodText = document.getElementById('moodText');
const moodImage = document.getElementById('moodImage');
const imageWrap = document.getElementById('imageWrap');
const buttons = Array.from(document.querySelectorAll('.btn[data-mood]'));
const resetBtn = document.getElementById('resetBtn');
const faviconLink = document.getElementById('favicon');
const body = document.body;

const DEFAULT_MOOD = 'initial';

// Utilitats
function setAriaPressed(activeMood){
  buttons.forEach(btn =>
    btn.setAttribute('aria-pressed', btn.dataset.mood === activeMood ? 'true' : 'false')
  );
}

function setFavicon(src){
  if (!faviconLink) return;
  if (src) faviconLink.href = src;
  else faviconLink.removeAttribute('href');
}

function applyMood(moodKey, {save = true} = {}){
  const mood = MOODS[moodKey] || MOODS[DEFAULT_MOOD];

  // Text
  moodText.textContent = mood.label;

  // Imatge
  if (mood.image) {
    imageWrap.classList.remove('no-image');
    imageWrap.classList.add('has-image');
    moodImage.style.animation = 'none';
    moodImage.src = mood.image;
    void moodImage.offsetWidth; // reflow
    moodImage.style.animation = '';
  } else {
    imageWrap.classList.remove('has-image');
    imageWrap.classList.add('no-image');
    moodImage.removeAttribute('src');
  }

  // Tema
  body.className = mood.bodyClass;

  // Botó actiu
  setAriaPressed(moodKey);

  // Favicon
  setFavicon(mood.favicon);

  // Desa estat
  if (save) {
    try { localStorage.setItem(STORAGE_KEY, moodKey); } catch {}
  }
}

function resetMood(){
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
  applyMood(DEFAULT_MOOD);
}

// Esdeveniments
buttons.forEach(btn => btn.addEventListener('click', () => applyMood(btn.dataset.mood)));
resetBtn.addEventListener('click', resetMood);

// Inicialització
(function init(){
  let startMood = DEFAULT_MOOD;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && MOODS[saved]) startMood = saved;
  } catch {}
  applyMood(startMood, {save: false});
})();

