// Ejercicio 1: Mi Primera Promesa
function saludar(nombre) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (nombre === "Alejo") {
                resolve(`Hola ${nombre}, bienvenido`);
            } else {
                reject("No te conozco");
            }
        }, 2000);
    });
}

function probarEjercicio1() {
    const nombre = document.getElementById('input-nombre').value;
    const output = document.getElementById('resultado-1');
    
    output.className = 'result-output loading';
    output.textContent = '⏳ Esperando 2 segundos...';
    output.style.display = 'block';
    
    saludar(nombre)
        .then((mensaje) => {
            output.className = 'result-output success';
            output.innerHTML = `✅ <strong>Resolve:</strong> "${mensaje}"`;
            actualizarCriterio(1, true);
            actualizarCriterio(3, true);
        })
        .catch((error) => {
            output.className = 'result-output error';
            output.innerHTML = `❌ <strong>Reject:</strong> "${error}"`;
            actualizarCriterio(4, true);
        });
}

// Ejercicio 2: Encadenamiento Simple
function obtenerNumero() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(10);
        }, 2000);
    });
}

function multiplicarPorDos(numero) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(numero * 2);
        }, 2000);
    });
}

function probarEjercicio2() {
    const output = document.getElementById('resultado-2');
    
    output.className = 'result-output loading';
    output.textContent = '⏳ Obteniendo número...';
    output.style.display = 'block';
    
    obtenerNumero()
        .then((num) => {
            output.textContent = `📦 Número obtenido: ${num}. Multiplicando...`;
            return multiplicarPorDos(num);
        })
        .then((resultado) => {
            output.className = 'result-output success';
            output.innerHTML = `✅ <strong>Resultado final:</strong> ${resultado}<br><small>10 → ×2 → ${resultado}</small>`;
            actualizarCriterio(2, true);
            actualizarCriterio(5, true);
        })
        .catch((error) => {
            output.className = 'result-output error';
            output.textContent = `❌ Error: ${error}`;
        });
}

// Error común: sin return
function probarErrorComun() {
    const output = document.getElementById('resultado-error');
    
    output.className = 'result-output loading';
    output.textContent = '⏳ Ejecutando sin return...';
    output.style.display = 'block';
    
    obtenerNumero()
        .then((num) => {
            // ERROR: Falta el return!
            multiplicarPorDos(num);
        })
        .then((resultado) => {
            output.className = 'result-output error';
            output.innerHTML = `⚠️ <strong>Resultado:</strong> ${resultado}<br><small>¿Por qué undefined? Porque el primer .then() no retornó nada (undefined), y ese valor pasó al siguiente .then()</small>`;
        });
}

// Ejercicio 3: Encadenamiento con Validación
function obtenerEdad() {
    const edadInput = document.getElementById('input-edad');
    const edad = parseInt(edadInput.value) || 17;
    
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(edad);
        }, 1500);
    });
}

function verificarMayorDeEdad(edad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (edad >= 18) {
                resolve("Eres mayor de edad");
            } else {
                reject("Eres menor de edad");
            }
        }, 1500);
    });
}

function probarEjercicio3() {
    const output = document.getElementById('resultado-3');
    
    output.className = 'result-output loading';
    output.textContent = '⏳ Verificando edad...';
    output.style.display = 'block';
    
    obtenerEdad()
        .then((edad) => {
            output.textContent = `📦 Edad obtenida: ${edad}. Verificando...`;
            return verificarMayorDeEdad(edad);
        })
        .then((mensaje) => {
            output.className = 'result-output success';
            output.innerHTML = `✅ <strong>${mensaje}</strong>`;
        })
        .catch((error) => {
            output.className = 'result-output error';
            output.innerHTML = `🚫 <strong>Acceso denegado:</strong> ${error}<br><small>El .catch() capturó el rechazo y detuvo el flujo</small>`;
            actualizarCriterio(4, true);
        });
}

// Actualizar tabla de evaluación
function actualizarCriterio(num, completado) {
    const celda = document.getElementById(`criterio-${num}`);
    if (celda && completado) {
        celda.textContent = '✅';
    }
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎯 Promesas en JavaScript cargadas');
});