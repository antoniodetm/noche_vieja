// --- CONFIGURACIÓN FIREBASE (Centralizada) ---
// Reemplaza estos valores con los de tu proyecto en la Consola de Firebase (https://console.firebase.google.com/)
const APP_VERSION = "1.0.1";

const firebaseConfig = {
    apiKey: "AIzaSyArwel_EcbrX8gFogXAwDOwlmUDqsi0hTA",
    authDomain: "compras-58fd2.firebaseapp.com",
    databaseURL: "https://compras-58fd2-default-rtdb.europe-west1.firebasedatabase.app/",
    projectId: "compras-58fd2",
    storageBucket: "compras-58fd2.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};

// Inicializar Firebase si no se ha inicializado previamente
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.database(); // Cambiado de firestore a database
