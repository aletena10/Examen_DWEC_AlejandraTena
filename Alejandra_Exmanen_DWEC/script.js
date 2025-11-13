// ========================================
// script.js - Generador de Tarjetas de Usuario
// Cumple con todos los requisitos de la actividad
// Autor: [Tu nombre]
// ========================================

// 1. ARRAY DE OBJETOS: Definimos un array con usuarios predefinidos
// Cada usuario es un objeto con propiedades: nombre, edad, email, activo
// Cumple: 4d (Uso de arrays), 4g (Estructura de objetos), 4i (Objetos definidos por el usuario)
const usuariosAleatorios = [
  { nombre: "Ana López", edad: 28, email: "ana.lopez@example.com", activo: true },
  { nombre: "Carlos Ruiz", edad: 34, email: "carlos.ruiz@example.com", activo: false },
  { nombre: "María Gómez", edad: 22, email: "maria.gomez@example.com", activo: true },
  { nombre: "José Martínez", edad: 45, email: "jose.martinez@example.com", activo: true },
  { nombre: "Laura Sánchez", edad: 19, email: "laura.sanchez@example.com", activo: false },
  { nombre: "Pedro Jiménez", edad: 31, email: "pedro.jimenez@example.com", activo: true },
  { nombre: "Sofía Díaz", edad: 27, email: "sofia.diaz@example.com", activo: true },
  { nombre: "Miguel Torres", edad: 40, email: "miguel.torres@example.com", activo: false },
  { nombre: "Elena Vega", edad: 33, email: "elena.vega@example.com", activo: true },
  { nombre: "Raúl Castro", edad: 29, email: "raul.castro@example.com", activo: false }
];

// 2. REFERENCIAS AL DOM: Obtenemos los elementos HTML que vamos a manipular
// Cumple: 3c (Objetos predefinidos para modificar aspecto), 4i (Uso de objetos del DOM)
const generarBtn = document.getElementById("generar-btn");           // Botón que dispara la acción
const contenedorTarjetas = document.getElementById("contenedor-tarjetas"); // Contenedor donde se insertarán las tarjetas

// 3. FUNCIÓN: Obtiene un usuario aleatorio del array
// Usa Math.random() y Math.floor() para generar índice aleatorio
// Devuelve una COPIA del objeto (spread operator) para evitar modificar el original
// Cumple: 2b (Uso de operadores), 4d (Uso de arrays), 4h (Métodos útiles)
function obtenerUsuarioAleatorio() {
  const indice = Math.floor(Math.random() * usuariosAleatorios.length); // Índice aleatorio entre 0 y longitud-1
  return { ...usuariosAleatorios[indice] }; // Clonamos el objeto para no alterar el original
}

// 4. FUNCIÓN: Crea una tarjeta HTML en el DOM a partir de un objeto usuario
// Usa createElement, innerHTML, classList, style y appendChild
// Cumple: 3d (Generación de contenido HTML dinámico), 3c (Modificación del DOM), 4f (Características OO)
function crearTarjeta(usuario) {
  // Crear contenedor principal de la tarjeta
  const tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta"); // Aplicar clase CSS definida en styles.css

  // Título: nombre del usuario
  const titulo = document.createElement("h2");
  titulo.textContent = usuario.nombre;

  // Párrafo: edad
  const edad = document.createElement("p");
  edad.innerHTML = `<strong>Edad:</strong> ${usuario.edad} años`;

  // Párrafo: email
  const email = document.createElement("p");
  email.innerHTML = `<strong>Email:</strong> ${usuario.email}`;

  // Párrafo: estado (activo/inactivo) con color condicional
  const estado = document.createElement("p");
  const color = usuario.activo ? "green" : "red"; // Operador ternario: lógica condicional
  estado.innerHTML = `<strong>Estado:</strong> <span style="color: ${color};">${usuario.activo ? "Activo" : "Inactivo"}</span>`;

  // Ensamblar todos los elementos dentro de la tarjeta
  tarjeta.appendChild(titulo);
  tarjeta.appendChild(edad);
  tarjeta.appendChild(email);
  tarjeta.appendChild(estado);

  return tarjeta; // Devolver el elemento completo para insertarlo en el DOM
}

// 5. FUNCIÓN PRINCIPAL: Genera las tarjetas solicitadas por el usuario
// Usa prompt(), parseInt(), validación, bucle for y manipulación del DOM
// Cumple: 2d (Conversiones entre tipos), 2e (Estructuras de decisión), 2f (Uso de bucles), 2h (Herramientas del entorno)
function generarTarjetas() {
  // Limpiar cualquier contenido previo en el contenedor
  contenedorTarjetas.innerHTML = "";

  // SOLICITAR CANTIDAD AL USUARIO mediante prompt
  // Valor por defecto: "5" (aparece en el campo)
  let cantidadStr = prompt("¿Cuántas tarjetas de usuario deseas generar?", "5");

  // Si el usuario cancela el prompt
  if (cantidadStr === null) {
    alert("Operación cancelada.");
    return; // Salir de la función
  }

  // CONVERTIR string a número usando parseInt
  const cantidad = parseInt(cantidadStr);

  // VALIDACIÓN DE ENTRADA:
  // - No es un número (isNaN)
  // - Menor que 1
  // - Mayor que 50 (límite razonable para evitar sobrecarga)
  if (isNaN(cantidad) || cantidad < 1 || cantidad > 50) {
    alert("Por favor, ingresa un número válido entre 1 y 50.");
    return; // No continuar si la entrada es inválida
  }

  // ARRAY para almacenar los usuarios generados (útil para depuración)
  const usuariosGenerados = [];

  // BUCLE FOR: Generar exactamente 'cantidad' tarjetas
  for (let i = 0; i < cantidad; i++) {
    const usuario = obtenerUsuarioAleatorio();     // Obtener usuario aleatorio
    usuariosGenerados.push(usuario);               // Guardar para depuración
    const tarjeta = crearTarjeta(usuario);         // Crear elemento HTML
    contenedorTarjetas.appendChild(tarjeta);       // Insertar en el DOM
  }

  // MOSTRAR EN CONSOLA: Información útil para DevTools
  // Cumple: 2h (Uso de consola), 2g (Comentarios útiles)
  console.log(`Se generaron ${cantidad} tarjeta(s):`, usuariosGenerados);
}

// 6. EVENTO: Asociar el clic del botón a la función principal
// Cumple: 4i (Uso de objetos definidos por el usuario - evento), 2h (Herramientas del navegador)
generarBtn.addEventListener("click", generarTarjetas);

// OPCIONAL: Generar 3 tarjetas al cargar la página (para demo)
// Descomenta la siguiente línea si quieres que se muestren tarjetas al inicio
// generarTarjetas();