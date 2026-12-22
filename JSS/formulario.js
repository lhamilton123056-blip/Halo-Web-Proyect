function validateForm() {
        var name = document.getElementById('name').value.trim();
        var tel = document.getElementById('tel').value.trim();
        var edad = document.getElementById('edad').value.trim();
        var email = document.getElementById('email').value.trim();
        var password = document.getElementById('password').value.trim();
        var warnings = document.getElementById('warnings');

        // Validar nombre
        if (name.length < 6) {
            warnings.textContent = "El nombre debe tener al menos 6 caracteres.";
            return false;
        }

        // Validar numero de teléfono
        if (!/^\d{10}$/.test(tel)) {
            warnings.textContent = "El número de teléfono debe tener 10 dígitos.";
            return false;
        }

        // Validar edad
        if (isNaN(edad) || edad < 13 || edad > 105) {
            warnings.textContent = "Por favor, ingresa una edad válida entre 13 y 105 años.";
            return false;
        }

        // Validar email
        if (!/\S+@\S+\.\S+/.test(email)) {
            warnings.textContent = "Por favor, ingresa un email válido.";
            return false;
        }

        // Validar contraseña
        if (password.length < 3 || !/[a-zA-Z]/.test(password)) {
            warnings.textContent = "La contraseña debe tener al menos 3 caracteres y contener al menos 1 letra.";
            return false;
        }

        // Si todas las validaciones pasan, se puede enviar el formulario
        return true;
}