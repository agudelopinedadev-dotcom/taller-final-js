const formRegistro = document.getElementById("formRegistro");
const inputNombre = document.getElementById("nombre");
const inputDocumento = document.getElementById("documento");
const inputCorreo = document.getElementById("correo");
const selectPrograma = document.getElementById("programa");
const errorNombre = document.getElementById("errorNombre");
const errorDocumento = document.getElementById("errorDocumento");
const errorCorreo = document.getElementById("errorCorreo");
const errorPrograma = document.getElementById("errorPrograma");
const estadoSistema = document.getElementById("estadoSistema");
const tablaAprendices = document.getElementById("tablaAprendices");
const contador = document.getElementById("contador");
const btnGuardar = document.getElementById("btnGuardar");
const btnLimpiarTodo = document.getElementById("btnLimpiarTodo");

const CLAVE_STORAGE = "aprendices";

// Escapa el texto antes de meterlo en innerHTML (evita inyeccion de HTML/JS)
const escaparHTML = (texto) => String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const cargarAprendices = () => {
    try {
        const guardados = JSON.parse(localStorage.getItem(CLAVE_STORAGE));
        return Array.isArray(guardados) ? guardados : [];
    } catch (error) {
        return [];
    }
};

let aprendices = cargarAprendices();

const guardarEnLocalStorage = () => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(aprendices));
};

const renderizarTabla = () => {
    contador.textContent = aprendices.length;
    if (aprendices.length === 0) {
        tablaAprendices.innerHTML = `<tr><td colspan="7">No hay aprendices registrados todavia.</td></tr>`;
        return;
    }
    tablaAprendices.innerHTML = aprendices
        .map((aprendiz, index) => `
            <tr>
                <td>${escaparHTML(aprendiz.documento)}</td>
                <td>${escaparHTML(aprendiz.nombre)}</td>
                <td>${escaparHTML(aprendiz.correo)}</td>
                <td>${escaparHTML(aprendiz.programa)}</td>
                <td>${escaparHTML(aprendiz.modalidad)}</td>
                <td>${escaparHTML(aprendiz.observaciones)}</td>
                <td><button type="button" onclick="eliminarAprendiz(${index})">Eliminar</button></td>
            </tr>
        `)
        .join("");
};

const eliminarAprendiz = (indice) => {
    aprendices.splice(indice, 1);
    guardarEnLocalStorage();
    renderizarTabla();
};

renderizarTabla();

const validarNombre = () => {
    const valor = inputNombre.value.trim();
    if (valor.length < 3) {
        errorNombre.textContent = "El nombre debe contener al menos 3 caracteres.";
        return false;
    }
    errorNombre.textContent = "";
    return true;
};

const validarDocumento = () => {
    const valor = inputDocumento.value.trim();
    if (!/^\d{6,12}$/.test(valor)) {
        errorDocumento.textContent = "El documento debe tener entre 6 y 12 números.";
        return false;
    }
    errorDocumento.textContent = "";
    return true;
};

const validarCorreo = () => {
    const valor = inputCorreo.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
        errorCorreo.textContent = "Ingresa un correo electronico valido.";
        return false;
    }
    errorCorreo.textContent = "";
    return true;
};

const validarPrograma = () => {
    if (selectPrograma.value === "") {
        errorPrograma.textContent = "Debes seleccionar un programa.";
        return false;
    }
    errorPrograma.textContent = "";
    return true;
};

inputNombre.addEventListener("input", validarNombre);
inputDocumento.addEventListener("input", validarDocumento);
inputCorreo.addEventListener("input", validarCorreo);
selectPrograma.addEventListener("change", validarPrograma);

const prepararRegistro = (nuevoAprendiz, callback) => {
    callback("Verificando datos del formulario...");
    setTimeout(() => {
        const datosLimpios = {
            nombre: nuevoAprendiz.nombre.trim(),
            documento: nuevoAprendiz.documento.trim(),
            correo: nuevoAprendiz.correo.trim().toLowerCase(),
            programa: nuevoAprendiz.programa,
            modalidad: nuevoAprendiz.modalidad,
            observaciones: (nuevoAprendiz.observaciones || "").trim()
        };
        callback(null, datosLimpios);
    }, 600);
};

const guardarAprendizPromesa = (datosAprendiz) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const yaExiste = aprendices.some((item) => item.documento === datosAprendiz.documento);
            if (yaExiste) {
                reject(`El documento ${datosAprendiz.documento} ya está registrado.`);
            } else {
                aprendices.push(datosAprendiz);
                guardarEnLocalStorage();
                resolve(`¡Aprendiz ${datosAprendiz.nombre} registrado con exito!`);
            }
        }, 900);
    });
};

formRegistro.addEventListener("submit", (event) => {
    event.preventDefault();
    const nombreOk = validarNombre();
    const docOk = validarDocumento();
    const correoOk = validarCorreo();
    const programaOk = validarPrograma();
    if (!nombreOk || !docOk || !correoOk || !programaOk) {
        estadoSistema.textContent = "Corrige los campos marcados en rojo antes de guardar.";
        estadoSistema.style.color = "red";
        return;
    }
    const formData = new FormData(formRegistro);
    const datosFormulario = Object.fromEntries(formData.entries());

    // Se deshabilita el boton mientras se guarda para evitar registros dobles por doble clic
    btnGuardar.disabled = true;

    prepararRegistro(datosFormulario, (mensajeEstado, datosLimpios) => {
        if (!datosLimpios) {
            estadoSistema.textContent = mensajeEstado;
            estadoSistema.style.color = "gray";
            return;
        }
        guardarAprendizPromesa(datosLimpios)
            .then((mensajeExito) => {
                estadoSistema.textContent = mensajeExito;
                estadoSistema.style.color = "green";
                renderizarTabla();
                formRegistro.reset();
            })
            .catch((mensajeError) => {
                estadoSistema.textContent = mensajeError;
                estadoSistema.style.color = "red";
            })
            .finally(() => {
                btnGuardar.disabled = false;
            });
    });
});

btnLimpiarTodo.addEventListener("click", () => {
    if (!confirm("¿Seguro que quieres borrar todos los registros? Esta acción no se puede deshacer.")) {
        return;
    }
    aprendices = [];
    guardarEnLocalStorage();
    renderizarTabla();
    estadoSistema.textContent = "Todos los registros fueron eliminados.";
    estadoSistema.style.color = "orange";
});
