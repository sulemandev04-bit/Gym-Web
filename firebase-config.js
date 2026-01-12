import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase, ref, set, push ,remove, update} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyAMId2rAeujKQ13OfyJPvcJVHxQLh1e93s",
    authDomain: "gymweb-1623a.firebaseapp.com",
    databaseURL: "https://gymweb-1623a-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "gymweb-1623a",
    storageBucket: "gymweb-1623a.firebasestorage.app",
    messagingSenderId: "651405310586",
    appId: "1:651405310586:web:f60698ac40b4fc693f19c3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export { remove, update };

// Helper for popups
export function showPopup(message) {
    const popup = document.getElementById('popup');
    if (popup) {
        document.getElementById('popupText').innerText = message;
        popup.classList.remove('hidden');
    } else {
        alert(message);
    }
}