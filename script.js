const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const demoForm = document.getElementById("demoForm");
const formFeedback = document.getElementById("formFeedback");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });
}

if (demoForm && formFeedback) {
  demoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nombreInput = document.getElementById("nombre");
    const nombre = nombreInput ? nombreInput.value.trim() : "";

    if (!nombre) {
      formFeedback.textContent = "Por favor escribe tu nombre antes de enviar.";
      return;
    }

    formFeedback.textContent = `Listo, ${nombre}. Tu prueba de interacción se registró correctamente.`;
    demoForm.reset();
  });
}