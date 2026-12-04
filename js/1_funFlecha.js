const formulario = document.querySelector("form");
const nombre = document.querySelector(".inputForm");
const errorNombre = document.querySelector("#errorNombre");

const validarNombre = () => {
    const nombreValue = nombre.value.trim();
    if (nombreValue === "") {
        errorNombre.textContent = "El nombre no puede estar vacio";
        return false;
    }
    else if (nombreValue.length < 2) {
        errorNombre.textContent = "El nombre debe tener al menos 2 caracteres";
        return false;
    }
    else {
        errorNombre.textContent = "";
        return true;
    }
};

nombre.addEventListener ("input", validarNombre);
formulario.addEventListener ("submit", (event) => {
    event.preventDefault();
    if (validarNombre()) {
        alert(`Hola ${nombre.value.trim()} gracias por tu mensaje, te responderemos a la brevedad`);
    }
});
