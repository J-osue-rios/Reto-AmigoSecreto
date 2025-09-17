// Lista para almacenar los nombres ingresados
let listaAmigos = [];

// Función para agregar un nombre a la lista
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor ingresa un nombre válido.");
        return;
    }

    listaAmigos.push(nombre);
    input.value = "";
    actualizarLista();
}

// Función para mostrar los nombres en la lista
function actualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // Limpiar lista antes de actualizar

    listaAmigos.forEach((nombre, index) => {
        const item = document.createElement("li");
        item.textContent = `${index + 1}. ${nombre}`;
        item.classList.add("name-item"); // Puedes usar esta clase en tu CSS
        lista.appendChild(item);
    });
}

// Función para realizar el sorteo
function sortearAmigo() {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // Limpiar resultado anterior

    if (listaAmigos.length === 0) {
        alert("No hay nombres para sortear.");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    const nombreElegido = listaAmigos[indiceAleatorio];

    const itemResultado = document.createElement("li");
    itemResultado.textContent = `🎉 El amigo secreto es: ${nombreElegido}`;
    itemResultado.classList.add("result-item"); // Puedes definir esta clase en tu CSS
    resultado.appendChild(itemResultado);
}
