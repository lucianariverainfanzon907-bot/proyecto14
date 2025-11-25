const button = document.querySelector("#boton");

button.addEventListener("click", () => {
    if (!document.startViewTransition) {
        updateDOM();
        return;
    }

    document.startViewTransition(() => updateDOM());
});

function updateDOM() {
    document.querySelector(".content").innerHTML = `
        <h1 class="nuevo-titulo">Nuevo Contenido Cargado</h1>
        <p>Este contenido aparece con una View Transition.</p>
    `;
}
