window.onload = function(){
    $('#onload').fadeOut();
    $('body').removeClass('hidden');
}

var header = document.getElementById('Header');
window.addEventListener('scroll', ()=>{
    var scroll = window.scrollY
    if(scroll>10) {
        header.style.backgroundColor = '#121212'
    }else{
        header.style.backgroundColor = 'transparent'
    }
});
//Iniciar sesion

function iniciar() {
    var form = document.getElementById("registration-form");
    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Evita que se envie el formulario
        validarFormulario();
    });
}

function validarFormulario() {
    var nombreInput = document.getElementById("name");
    var contraseñaInput = document.getElementById("psw");

    var nombre = nombreInput.value.trim();
    var contraseña = contraseñaInput.value.trim();

    if (nombre.length < 3) {
        alert("Ingrese un nombre con al menos 3 caracteres");
        limpiarCampos(nombreInput, contraseñaInput);
        return false;
    }

    if (nombre.length > 20) {
        alert("Nombre demasiado largo, por favor ingrese un nombre con menos de 20 caracteres");
        limpiarCampos(nombreInput, contraseñaInput);
        return false;
    }

    if (!isNaN(nombre)) {
        alert("El nombre no puede contener solo números");
        limpiarCampos(nombreInput, contraseñaInput);
        return false;
    }

    if (nombre === "") {
        alert("Por favor, ingresa un nombre.");
        limpiarCampos(nombreInput, contraseñaInput);
        return false;
    }

    if (contraseña.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres");
        limpiarCampos(nombreInput, contraseñaInput);
        return false;
    }

    if (!isNaN(contraseña)) {
        alert("La contraseña no puede contener solo números, por favor ingrese denuevo");
        limpiarCampos(nombreInput, contraseñaInput);
        return false;
    }

    if (contraseña === "") {
        alert("Por favor, ingresa una contraseña.");
        limpiarCampos(nombreInput, contraseñaInput);
        return false;
    }

    // Si se superan todas las validaciones, puedes enviar el formulario
    enviarFormulario();
}

function enviarFormulario() {
    alert("¡Formulario enviado correctamente!");
    // Limpiar los campos después de enviar el formulario
    limpiarCampos(document.getElementById("name"), document.getElementById("psw"));
}

function limpiarCampos(nombreInput, contraseñaInput) {
    // Limpiar los campos
    nombreInput.value = '';
    contraseñaInput.value = '';
}

window.addEventListener("load", iniciar, false);