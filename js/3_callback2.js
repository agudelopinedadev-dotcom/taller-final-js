const formCallback2 = document.getElementById("formCallback2");
const inputTarea = document.getElementById("tarea");
const selectPrioridad = document.getElementById("prioridad");
const resultadoCallback2 = document.getElementById("resultadoCallback2");

// Funcion que recibe la tarea, la prioridad y una funcion de callback

function procesarTarea(tarea,prioridad,callback){
    setTimeout(() => {
        // 1. Aqui se usa tarea
        const tareaLimpia = tarea.trim()
        if(tareaLimpia===""){
            //3.Aqui se llama callback y se le pasan 2 valores: mensaje y color
            callback("Escribe una tarea antes de continuar.", "red");

        }else if(prioridad === "alta"){
            callback("URGENTE: "+ tareaLimpia, "orange");
        }else{
            callback("NORMAL: "+ tareaLimpia, "green");
        }
    }, 1000);
}

formCallback2.addEventListener("submit", (event) =>{
    event.preventDefault();
    resultadoCallback2.textContent="Procesando tarea...";
    resultadoCallback2.style.color = "gray";
    // Llamamos a procesar tarea y le pasamos los 3 argumentos:
    procesarTarea(
        inputTarea.value, // 1. Este valor llena el parametro tarea
        selectPrioridad.value, // 2. Este valor llena el parametro prioridad
        (mensaje, color) => { // esta funcion flecha llena el parametro
            resultadoCallback2.textContent=mensaje;
            resultadoCallback2.style.color=color;
        }
    );
});