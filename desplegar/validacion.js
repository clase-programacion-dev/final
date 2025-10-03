document.querySelector('form').addEventListener('submit', function(e) {
    const usuario = document.getElementById('usuario').value.trim();
    const contrasena = document.getElementById('contrasena').value;

    // Usuario: solo letras, 3-8 caracteres
    const usuarioRegex = /^[A-Za-z]{3,10}$/; /* lo que tenemos entre corchetes son los caracteres permitidos y dentro de las llaves tenemos la longitud de caracteres permitidos */
    if (!usuarioRegex.test(usuario)) {
        alert('El usuario debe contener solo letras y tener entre 3 y 8 caracteres.'); /* Mensaje que se va a mostrar en pantalla */
        e.preventDefault();
        return;
    }

    // Contraseña: 5-15 caracteres, al menos 2 números y 1 símbolo especial
    const contrasenaRegex = /^(?=(?:.*\d){2,})(?=.*[!@#$%^&*()_\-+=\[\]{};:'",.<>/?\\|`~]).{5,15}$/;
    if (!contrasenaRegex.test(contrasena)) {
        alert('La contraseña debe tener entre 5 y 15 caracteres, al menos 2 números y 1 símbolo especial.');
        e.preventDefault();
        return;
    }
});
