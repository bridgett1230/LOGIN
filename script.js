// Inicializar Firebase
// La configuración se carga desde firebase-config.js

// Referencias a los elementos del DOM
let registerForm = document.getElementById('registerForm');
let loginForm = document.getElementById('loginForm');
let logoutBtn = document.getElementById('logoutBtn');
let logoutBtn2 = document.getElementById('logoutBtn2');

// Verificar el estado de autenticación
function checkAuthState() {
    firebase.auth().onAuthStateChanged((user) => {
        const currentPath = window.location.pathname.split('/').pop();
        
        if (user) {
            // Usuario autenticado
            if (currentPath === 'login.html' || currentPath === 'register.html') {
                window.location.href = 'welcome.html';
            }
            displayWelcomeMessage(user);
        } else {
            // Usuario no autenticado
            if (currentPath === 'welcome.html') {
                window.location.href = 'index.html';
            }
        }
    });
}

// Mostrar mensaje de bienvenida
function displayWelcomeMessage(user) {
    if (window.location.pathname.includes('welcome.html')) {
        const welcomeMessage = document.getElementById('welcomeMessage');
        if (welcomeMessage && user) {
            const displayName = user.displayName || user.email.split('@')[0];
            welcomeMessage.textContent = `¡Bienvenido/a, ${displayName}!`;
        }
    }
}

// Mostrar mensajes de error
function showError(message) {
    // Eliminar mensajes de error anteriores
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#ff4444';
    errorDiv.style.marginBottom = '15px';
    errorDiv.style.padding = '10px';
    errorDiv.style.borderRadius = '4px';
    errorDiv.style.backgroundColor = '#ffebee';
    errorDiv.style.border = '1px solid #ffcdd2';
    errorDiv.textContent = message;
    
    const forms = document.querySelectorAll('form');
    if (forms.length > 0) {
        forms[0].insertBefore(errorDiv, forms[0].firstChild);
    }
}

// Manejar registro de usuario
async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Validación
    if (!name || !email || !password) {
        showError('Por favor completa todos los campos');
        return;
    }
    
    if (password.length < 6) {
        showError('La contraseña debe tener al menos 6 caracteres');
        return;
    }
    
    try {
        // Crear usuario en Firebase Auth
        const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
        
        // Actualizar el perfil del usuario con el nombre
        await userCredential.user.updateProfile({
            displayName: name
        });
        
        // Redirigir a la página de bienvenida
        window.location.href = 'welcome.html';
    } catch (error) {
        console.error('Error en el registro:', error);
        
        // Manejar errores específicos
        switch(error.code) {
            case 'auth/email-already-in-use':
                showError('El correo electrónico ya está en uso');
                break;
            case 'auth/invalid-email':
                showError('El correo electrónico no es válido');
                break;
            case 'auth/weak-password':
                showError('La contraseña es demasiado débil');
                break;
            default:
                showError('Error en el registro. Por favor, inténtalo de nuevo.');
        }
    }
}

// Manejar inicio de sesión
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Validación
    if (!email || !password) {
        showError('Por favor ingresa tu correo y contraseña');
        return;
    }
    
    try {
        // Iniciar sesión con Firebase Auth
        await firebase.auth().signInWithEmailAndPassword(email, password);
        
        // Redirigir a la página de bienvenida
        window.location.href = 'welcome.html';
    } catch (error) {
        console.error('Error en el inicio de sesión:', error);
        
        // Manejar errores específicos
        switch(error.code) {
            case 'auth/user-not-found':
                showError('No existe una cuenta con este correo electrónico');
                break;
            case 'auth/wrong-password':
                showError('Contraseña incorrecta');
                break;
            case 'auth/user-disabled':
                showError('Esta cuenta ha sido deshabilitada');
                break;
            default:
                showError('Error en el inicio de sesión. Verifica tus credenciales.');
        }
    }
}

// Manejar cierre de sesión
async function handleLogout() {
    try {
        await firebase.auth().signOut();
        window.location.href = 'index.html';
    } catch (error) {
        console.error('Error al cerrar sesión:', error);
        showError('Error al cerrar sesión. Por favor, inténtalo de nuevo.');
    }
}

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    // Verificar el estado de autenticación
    checkAuthState();
    
    // Configurar manejadores de eventos
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    if (logoutBtn2) {
        logoutBtn2.addEventListener('click', handleLogout);
    }
});
