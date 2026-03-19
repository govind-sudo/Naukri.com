import { auth, db, googleProvider } from './firebase-config.js';
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Work status toggle
function selectStatus(el) {
  document.querySelectorAll('.status-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}
window.selectStatus = selectStatus;

// Email/Password Register
document.querySelector('.register-btn').addEventListener('click', async () => {
  const name     = document.querySelectorAll('.field-group input')[0].value.trim();
  const email    = document.querySelectorAll('.field-group input')[1].value.trim();
  const password = document.querySelectorAll('.field-group input')[2].value.trim();
  const mobile   = document.querySelectorAll('.field-group input')[3].value.trim();
  const status   = document.querySelector('.status-card.active .status-title')?.textContent || '';

  if (!name || !email || !password || !mobile) {
    alert('Please fill all required fields.');
    return;
  }
  if (password.length < 6) {
    alert('Password must be at least 6 characters.');
    return;
  }

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCred.user, { displayName: name });

    await setDoc(doc(db, 'users', userCred.user.uid), {
      name, email, mobile, workStatus: status,
      createdAt: new Date().toISOString()
    });

    window.location.href = 'dashboard.html';
  } catch (err) {
    alert(err.message);
  }
});

// Google Register
document.querySelector('.google-btn').addEventListener('click', async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    await setDoc(doc(db, 'users', user.uid), {
      name: user.displayName,
      email: user.email,
      mobile: '',
      workStatus: '',
      createdAt: new Date().toISOString()
    }, { merge: true });

    window.location.href = 'dashboard.html';
  } catch (err) {
    alert(err.message);
  }
});

