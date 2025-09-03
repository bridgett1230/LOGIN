/*
INSTRUCCIONES DE CONFIGURACIÓN DE FIREBASE:

1. Ve a la consola de Firebase: https://console.firebase.google.com/
2. Crea un nuevo proyecto o selecciona uno existente
3. Haz clic en el ícono </> para agregar una aplicación web
4. Registra tu aplicación con un nombre
5. Copia el objeto de configuración que te proporciona Firebase
6. Reemplaza los valores en el objeto firebaseConfig a continuación
7. Asegúrate de que la autenticación por correo/contraseña esté habilitada en la consola de Firebase
   - Ve a Authentication > Sign-in method
   - Habilita el proveedor de correo/contraseña
*/

// Configuración de Firebase (reemplaza con tu configuración)
const firebaseConfig = {
    apiKey: "AIzaSyB6sKstLrnNoPiZsyAqlyHYVZSdGi7boxs",
    authDomain: "proyectob-2daae.firebaseapp.com",
    projectId: "proyectob-2daae",
    storageBucket: "proyectob-2daae.firebasestorage.app",
    messagingSenderId: "663324319642",
    appId: "1:663324319642:web:4ccb8b82bbd803f8876423",
    measurementId: "G-MXVPV3R6EZ"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

// Referencia al servicio de autenticación
const auth = firebase.auth();

// Referencia a la base de datos (opcional, por si la necesitas más adelante)
const db = firebase.firestore();
