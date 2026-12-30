// Domaria – sdílené napojení na Firebase (účty, profil, recenze).
// Konfigurace webové aplikace je veřejná, data chrání bezpečnostní pravidla ve Firestore.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, sendEmailVerification, sendPasswordResetEmail, deleteUser, reload, setPersistence,
  browserLocalPersistence, reauthenticateWithCredential, EmailAuthProvider
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {
  getFirestore, doc, getDoc, setDoc, deleteDoc, collection, addDoc, query, where, getDocs,
  updateDoc, serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

export const firebaseConfig = {
  apiKey: 'AIzaSyCOtja3VyvtoOtFsUx6UTCUnd5VPJSRRUI',
  authDomain: 'domaria-shop.firebaseapp.com',
  projectId: 'domaria-shop',
  messagingSenderId: '184922683360',
  appId: '1:184922683360:web:c1aaeb2cbe90f2875c5d85'
};
export const ADMIN_EMAIL = 'info@domaria-shop.cz';
export const SITE = 'https://domaria-shop.cz/';

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
auth.languageCode = (() => { try { return localStorage.getItem('dshop-lang') === 'en' ? 'en' : 'cs'; } catch (e) { return 'cs'; } })();
setPersistence(auth, browserLocalPersistence).catch(() => {});
export const db = getFirestore(app);

export const isAdmin = u => !!u && u.email === ADMIN_EMAIL && u.emailVerified;

export {
  onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut,
  sendEmailVerification, sendPasswordResetEmail, deleteUser, reload, reauthenticateWithCredential, EmailAuthProvider,
  doc, getDoc, setDoc, deleteDoc, collection, addDoc, query, where, getDocs, updateDoc, serverTimestamp
};

// Srozumitelné hlášky místo technických kódů Firebase
export function errText(e, EN) {
  const c = (e && e.code) || '';
  const M = {
    'auth/email-already-in-use': ['Na tento e-mail už účet existuje. Zkus se přihlásit.', 'An account with this email already exists. Try signing in.'],
    'auth/invalid-email': ['Neplatná e-mailová adresa.', 'Invalid email address.'],
    'auth/weak-password': ['Heslo je moc slabé – použij aspoň 8 znaků.', 'Password is too weak – use at least 8 characters.'],
    'auth/invalid-credential': ['Špatný e-mail nebo heslo.', 'Wrong email or password.'],
    'auth/wrong-password': ['Špatný e-mail nebo heslo.', 'Wrong email or password.'],
    'auth/user-not-found': ['Špatný e-mail nebo heslo.', 'Wrong email or password.'],
    'auth/too-many-requests': ['Příliš mnoho pokusů. Zkus to za chvíli.', 'Too many attempts. Try again later.'],
    'auth/requires-recent-login': ['Z bezpečnostních důvodů zadej znovu heslo.', 'For security, please enter your password again.'],
    'auth/network-request-failed': ['Chyba připojení k internetu.', 'Network error.'],
    'permission-denied': ['Na tohle nemáš oprávnění.', 'You do not have permission for this.']
  };
  const m = M[c] || M[c.replace(/^firestore\//, '')];
  return m ? m[EN ? 1 : 0] : (EN ? 'Something went wrong: ' : 'Něco se nepovedlo: ') + (c || (e && e.message) || e);
}
