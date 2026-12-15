const chat = document.getElementById("chat");
const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");

function mostrarMensaje(texto, tipo) {
  const mensaje = document.createElement("div");
  mensaje.className = tipo;
  mensaje.textContent = texto;
  chat.appendChild(mensaje);
  chat.scrollTop = chat.scrollHeight;
}

async function enviarPregunta(pregunta) {
  if (!pregunta.trim()) return;

  mostrarMensaje(pregunta, "user-message");
  input.value = "";

  const cargando = document.createElement("div");
  cargando.className = "bot-message";
  cargando.textContent = "Consultando el Estatuto Orgánico...";
  chat.appendChild(cargando);

  sendButton.disabled = true;

  try {
    const respuesta = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pregunta })
    });

    const datos = await respuesta.json();
    cargando.remove();

    if (!respuesta.ok) {
      throw new Error(datos.error || "No se pudo obtener la respuesta.");
    }

    mostrarMensaje(datos.respuesta, "bot-message");

  } catch (error) {
    cargando.remove();
    mostrarMensaje(
      "No se pudo conectar con el servidor. Verifica que esté funcionando.",
      "bot-message"
    );
  } finally {
    sendButton.disabled = false;
    input.focus();
  }
}

form.addEventListener("submit", function(event) {
  event.preventDefault();
  enviarPregunta(input.value);
});

document.querySelectorAll("[data-question]").forEach(boton => {
  boton.addEventListener("click", () => {
    enviarPregunta(boton.dataset.question);
  });
});