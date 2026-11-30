document.addEventListener("DOMContentLoaded", function () {
  inicializarMenuMovil();
  inicializarTema();
  inicializarSlideshow();
  inicializarFiltrosModelos();
  inicializarAcordeon();
  inicializarFormulario();
});

function inicializarMenuMovil() {
  const btnMenu = document.querySelector("#btn-menu");
  const menuEnlaces = document.querySelector("#menu-enlaces");

  if (!btnMenu || !menuEnlaces) return;

  btnMenu.addEventListener("click", function () {
    const abierto = menuEnlaces.classList.toggle("abierto");
    btnMenu.setAttribute("aria-expanded", String(abierto));
  });
}

function inicializarTema() {
  const btnTema = document.querySelector("#btn-tema");
  if (!btnTema) return;

  const temaGuardado = localStorage.getItem("temaSilverArrow");
  if (temaGuardado === "claro") {
    document.body.classList.add("tema-claro");
    btnTema.textContent = "Modo Oscuro";
  }

  btnTema.addEventListener("click", function () {
    const esClaro = document.body.classList.toggle("tema-claro");
    btnTema.textContent = esClaro ? "Modo Oscuro" : "Modo Claro";
    localStorage.setItem("temaSilverArrow", esClaro ? "claro" : "oscuro");
  });
}

function inicializarSlideshow() {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const btnPrev = document.querySelector("#prev-slide");
  const btnNext = document.querySelector("#next-slide");

  if (slides.length === 0) return;

  let indiceActual = 0;

  function mostrarSlide(nuevoIndice) {
    slides[indiceActual].classList.remove("activo");
    dots[indiceActual].classList.remove("activo");

    indiceActual = (nuevoIndice + slides.length) % slides.length;

    slides[indiceActual].classList.add("activo");
    dots[indiceActual].classList.add("activo");
  }

  if (btnPrev) {
    btnPrev.addEventListener("click", () => mostrarSlide(indiceActual - 1));
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => mostrarSlide(indiceActual + 1));
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", function () {
      const idx = Number(dot.dataset.slide);
      mostrarSlide(idx);
    });
  });

  setInterval(() => {
    mostrarSlide(indiceActual + 1);
  }, 5000);
}

function inicializarFiltrosModelos() {
  const botonesFiltro = document.querySelectorAll(".boton-filtro");
  const tarjetas = document.querySelectorAll(".tarjeta-modelo");

  if (botonesFiltro.length === 0 || tarjetas.length === 0) return;

  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", function () {
      botonesFiltro.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");

      const categoria = boton.dataset.categoria;

      tarjetas.forEach((tarjeta) => {
        if (categoria === "todos" || tarjeta.dataset.categoria === categoria) {
          tarjeta.classList.remove("oculto");
        } else {
          tarjeta.classList.add("oculto");
        }
      });
    });
  });
}

function inicializarAcordeon() {
  const titulos = document.querySelectorAll(".acordeon-titulo");
  if (titulos.length === 0) return;

  titulos.forEach((titulo) => {
    titulo.addEventListener("click", function () {
      const item = titulo.parentElement;
      const abierto = item.classList.toggle("abierto");
      const icono = titulo.querySelector(".acordeon-icono");

      titulo.setAttribute("aria-expanded", String(abierto));
      if (icono) {
        icono.textContent = abierto ? "−" : "+";
      }
    });
  });
}

function inicializarFormulario() {
  const formulario = document.querySelector(".formulario");
  if (!formulario) return;

  const datos = {
    nombre: "",
    email: "",
    telefono: "",
    modelo: "",
    mensaje: "",
  };

  const nombreInput = document.querySelector("#nombre");
  const emailInput = document.querySelector("#email");
  const telefonoInput = document.querySelector("#telefono");
  const modeloSelect = document.querySelector("#modelo");
  const mensajeInput = document.querySelector("#mensaje");

  function leerTexto(e) {
    datos[e.target.id] = e.target.value.trim();
  }

  nombreInput.addEventListener("input", leerTexto);
  emailInput.addEventListener("input", leerTexto);
  telefonoInput.addEventListener("input", leerTexto);
  modeloSelect.addEventListener("change", leerTexto);
  mensajeInput.addEventListener("input", leerTexto);

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const { nombre, email, telefono, modelo, mensaje } = datos;

    if (
      nombre === "" ||
      email === "" ||
      telefono === "" ||
      modelo === "" ||
      mensaje === ""
    ) {
      mostrarAlerta("Todos los campos son obligatorios.", true);
      return;
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
      mostrarAlerta("Ingresa un correo electrónico válido.", true);
      return;
    }

    if (telefono.length < 7) {
      mostrarAlerta(
        "El número de teléfono debe tener al menos 7 dígitos.",
        true,
      );
      return;
    }

    mostrarAlerta(
      `Solicitud recibida para ${modelo}. Nuestro equipo te contactará pronto.`,
      false,
    );
    formulario.reset();
    Object.keys(datos).forEach((clave) => (datos[clave] = ""));
  });

  function mostrarAlerta(texto, esError) {
    const alertaPrevia = formulario.querySelector(".error, .correcto");
    if (alertaPrevia) alertaPrevia.remove();

    const alerta = document.createElement("P");
    alerta.textContent = texto;
    alerta.classList.add(esError ? "error" : "correcto");
    formulario.appendChild(alerta);

    setTimeout(() => {
      alerta.remove();
    }, 5000);
  }
}
