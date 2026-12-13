// --- CONFIGURACIÓN FIREBASE (Centralizada) ---
// Reemplaza estos valores con los de tu proyecto en la Consola de Firebase (https://console.firebase.google.com/)
const APP_VERSION = "1.0.3";

const firebaseConfig = {
    apiKey: "AIzaSyArwel_EcbrX8gFogXAwDOwlmUDqsi0hTA",
    authDomain: "compras-58fd2.firebaseapp.com",
    databaseURL: "https://compras-58fd2-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "compras-58fd2",
    storageBucket: "compras-58fd2.firebasestorage.app",
    messagingSenderId: "591579835512",
    appId: "1:591579835512:web:8da32af8f587dbfafb918d",
    measurementId: "G-EXCRMPVJ53"
};

// Inicializar Firebase si no se ha inicializado previamente
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.database(); // Cambiado de firestore a database
