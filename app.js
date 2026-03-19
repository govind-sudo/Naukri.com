// ── ADD THIS AT THE TOP of app.js ──
import { auth, googleProvider } from './firebase-config.js';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";



document.addEventListener('DOMContentLoaded', () => {
    // 1. Select the text element inside the dropdown
    const display = document.querySelector('.exp');
    
    // 2. Select all the option divs inside the dropdown menu
    // We target the divs inside the absolute container
    const options = document.querySelectorAll('.group .absolute div div');

    options.forEach(option => {
        option.addEventListener('click', function() {
            // Get the text content. 
            // If it's the "Fresher" one, we just want the word "Fresher"
            let newValue = this.innerText;
            
            // Clean up the text if it contains "(less than 1 year)"
            if (newValue.includes('Fresher')) {
                newValue = 'Fresher';
            }

            // Update the display text
            if (display) {
                display.innerText = newValue;
                display.style.color = '#111827'; // Darker color to show selection
                display.style.fontWeight = '500';
            }
        });
    });
});


function scrollSlider(direction) {
    const slider = document.getElementById('company-slider');
    const scrollAmount = 301; // Width of one card (285) + gap (16)
    
    if (direction === 'left') {
        slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

const track = document.getElementById('sliderTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const cardWidth = 240;

  function slide(dir) {
    track.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
    setTimeout(updateBtns, 350);
  }

  function updateBtns() {
    prevBtn.classList.toggle('disabled', track.scrollLeft <= 0);
    nextBtn.classList.toggle('disabled', track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  }

  track.addEventListener('scroll', updateBtns);
  updateBtns();


    let rolePage = 0;
  const roleTotal = 3;

  function nextRolePage() {
    document.getElementById('rp-' + rolePage).classList.add('hidden');
    document.getElementById('rp-' + rolePage).classList.remove('grid');
    const d = document.getElementById('rd-' + rolePage);
    d.style.width = '8px'; d.classList.add('rounded-full'); d.classList.remove('bg-gray-900'); d.classList.add('bg-gray-300');

    rolePage = (rolePage + 1) % roleTotal;

    document.getElementById('rp-' + rolePage).classList.remove('hidden');
    document.getElementById('rp-' + rolePage).classList.add('grid');
    const nd = document.getElementById('rd-' + rolePage);
    nd.style.width = '22px'; nd.classList.remove('rounded-full'); nd.classList.remove('bg-gray-300'); nd.classList.add('bg-gray-900');
  }

  function setFilter(el) {
    document.querySelectorAll('.filter-pill').forEach(b => {
        b.classList.remove('active-pill');
    });
    el.classList.add('active-pill');
}


const coTrack = document.getElementById('coTrack');
const coPrev  = document.getElementById('coPrev');
const coNext  = document.getElementById('coNext');

function coSlide(dir) {
  coTrack.scrollBy({ left: dir * 620, behavior: 'smooth' });
  setTimeout(updateCoBtns, 350);
}

function updateCoBtns() {
  coPrev.classList.toggle('off', coTrack.scrollLeft <= 0);
  coNext.classList.toggle('off', coTrack.scrollLeft + coTrack.clientWidth >= coTrack.scrollWidth - 4);
}

coTrack.addEventListener('scroll', updateCoBtns);
updateCoBtns();


const evTrack = document.getElementById('evTrack');
const evPrev  = document.getElementById('evPrev');
const evNext  = document.getElementById('evNext');

function evSlide(dir) {
  evTrack.scrollBy({ left: dir * 320, behavior: 'smooth' });
  setTimeout(updateEvBtns, 350);
}

function updateEvBtns() {
  evPrev.classList.toggle('off', evTrack.scrollLeft <= 0);
  evNext.classList.toggle('off', evTrack.scrollLeft + evTrack.clientWidth >= evTrack.scrollWidth - 4);
}

evTrack.addEventListener('scroll', updateEvBtns);
updateEvBtns();


const loginOverlay = document.getElementById('loginOverlay');
const loginPanel = document.getElementById('loginPanel');
const closeLoginPanel = document.getElementById('closeLoginPanel');
const panelPassword = document.getElementById('panelPassword');
const panelShowPass = document.getElementById('panelShowPass');

// If already logged in → go to dashboard
onAuthStateChanged(auth, (user) => {
  if (user) window.location.href = 'dashboard.html';
});

// Open panel
document.querySelector('.openLogin').addEventListener('click', () => {
  loginPanel.classList.add('open');
  loginOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
});

// Close panel
function closePanel() {
  loginPanel.classList.remove('open');
  loginOverlay.classList.remove('open');
  document.body.style.overflow = '';
}
closeLoginPanel.addEventListener('click', closePanel);
loginOverlay.addEventListener('click', closePanel);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });

// Show/hide password
panelShowPass.addEventListener('click', () => {
  const isPassword = panelPassword.type === 'password';
  panelPassword.type = isPassword ? 'text' : 'password';
  panelShowPass.textContent = isPassword ? 'Hide' : 'Show';
});

// Email/Password Login
document.querySelector('.panel-btn-submit').addEventListener('click', async () => {
  const email    = document.querySelector('#loginPanel .panel-input-wrap input[type="text"]').value.trim();
  const password = document.getElementById('panelPassword').value.trim();

  if (!email || !password) { alert('Please enter email and password.'); return; }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = 'dashboard.html';
  } catch (err) {
    alert('Login failed: ' + err.message);
  }
});

// Google Login
document.querySelector('.panel-btn-google').addEventListener('click', async () => {
  try {
    await signInWithPopup(auth, googleProvider);
    window.location.href = 'dashboard.html';
  } catch (err) {
    alert(err.message);
  }
});


// ── ADD THESE AT THE VERY BOTTOM ──
window.scrollSlider = scrollSlider;
window.slide = slide;
window.nextRolePage = nextRolePage;
window.setFilter = setFilter;
window.coSlide = coSlide;
window.evSlide = evSlide;