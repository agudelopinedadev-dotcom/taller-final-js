const form1 = document.getElementById("form1");
const inputNombre = document.getElementById("nombre");
const errorNombre = document.getElementById("errorNombre");

// 1. Funcion flecha que recibe "nombre" y devuelve una promesa
const validarNombre = (nombre) => {
    return new Promise((cumplir, rechazar) => {
        setTimeout(() => {
            const limpio = nombre.trim();
            if(limpio.length<3){
                rechazar("El nombre debe tener al menos 3 caracteres.")
            }else if(/\d/.test(limpio)){
                rechazar("el nombre no puede contener numeros.")
            }else{
                cumplir(`¡Hola, ${limpio}! Nombre valido`);
            }
        }, 1500);
    })
}

form1.addEventListener("submit", (event) => {
    event.preventDefault();
    errorNombre.textContent = "Validando nombre...";
    errorNombre.style.color = "gray";
    validarNombre(inputNombre.value)
        .then((mensajeExito) => {
            errorNombre.textContent= mensajeExito;
            errorNombre.style.color = "green";
        })
        .catch((mensajeError) => {
            errorNombre.textContent=mensajeError;
            errorNombre.style.color = "red";
        });
});