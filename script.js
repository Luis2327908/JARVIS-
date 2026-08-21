function enviarMensaje() {

    const input =
        document.getElementById("pregunta");

    const chat =
        document.getElementById("chat");

    const pregunta =
        input.value.trim();

    if (pregunta === "") {
        return;
    }


    const mensajeUsuario =
        document.createElement("div");

    mensajeUsuario.className =
        "mensaje usuario";

    mensajeUsuario.textContent =
        pregunta;

    chat.appendChild(mensajeUsuario);

    input.value = "";


    const respuesta =
        document.createElement("div");

    respuesta.className =
        "mensaje ia";

    respuesta.textContent =
        "Soy JARVIS. Mi conexión con la IA todavía está siendo configurada.";

    chat.appendChild(respuesta);

    chat.scrollTop =
        chat.scrollHeight;
}
