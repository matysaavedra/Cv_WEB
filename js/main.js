/* =========================================================
   Comportamiento de la página
   ========================================================= */
(function () {
  "use strict";

  // Año del footer
  document.getElementById("anio").textContent = new Date().getFullYear();

  // ---------- Tema claro / oscuro ----------
  const raiz = document.documentElement;
  const btnTema = document.getElementById("btn-tema");

  function pintarIcono() {
    const oscuro = raiz.getAttribute("data-bs-theme") === "dark";
    btnTema.innerHTML = oscuro ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
  }
  btnTema.addEventListener("click", function () {
    const nuevo = raiz.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    raiz.setAttribute("data-bs-theme", nuevo);
    try { localStorage.setItem("tema", nuevo); } catch (e) {}
    pintarIcono();
  });
  pintarIcono();

  // ---------- Cerrar menú en celular al tocar un link ----------
  const menu = document.getElementById("menu");
  document.querySelectorAll("#menu .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // ---------- Proyectos ----------
  const contenedor = document.getElementById("lista-proyectos");

  function escapar(txt) {
    const d = document.createElement("div");
    d.textContent = txt == null ? "" : String(txt);
    return d.innerHTML;
  }

  function tarjetaProyecto(p) {
    const imagen = p.imagen
      ? '<img src="' + escapar(p.imagen) + '" class="card-img-top" alt="' + escapar(p.titulo) + '" loading="lazy">'
      : "";
    const chips = (p.tecnologias || []).map(function (t) { return "<span>" + escapar(t) + "</span>"; }).join("");
    const botones = [
      p.repo ? '<a class="btn btn-sm btn-outline-primary" href="' + escapar(p.repo) + '" target="_blank" rel="noopener"><i class="bi bi-github me-1"></i>Código</a>' : "",
      p.demo ? '<a class="btn btn-sm btn-primary" href="' + escapar(p.demo) + '" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right me-1"></i>Ver</a>' : ""
    ].join("");

    return (
      '<div class="col-md-6 col-lg-4 aparecer">' +
        '<article class="card card-proyecto h-100 shadow-sm">' + imagen +
          '<div class="card-body d-flex flex-column">' +
            '<h3 class="h5 card-title">' + escapar(p.titulo) + "</h3>" +
            '<p class="card-text">' + escapar(p.descripcion) + "</p>" +
            '<div class="chips mb-3">' + chips + "</div>" +
            '<div class="mt-auto d-flex gap-2">' + botones + "</div>" +
          "</div>" +
        "</article>" +
      "</div>"
    );
  }

  if (typeof PROYECTOS !== "undefined" && PROYECTOS.length > 0) {
    contenedor.innerHTML = PROYECTOS.map(tarjetaProyecto).join("");
  } else {
    contenedor.innerHTML =
      '<div class="col-12 aparecer">' +
        '<div class="proyecto-vacio text-center">' +
          '<i class="bi bi-bar-chart-line d-block mb-3"></i>' +
          '<h3 class="h5">Próximamente</h3>' +
          '<p class="text-body-secondary mb-3">Estoy trabajando en proyectos de estadística y ciencia de datos. ' +
          'Mientras tanto, podés seguir mi actividad en GitHub.</p>' +
          '<a class="btn btn-outline-primary btn-sm" href="' +
            (document.querySelector('a[href*="github.com"]') || {}).href +
          '" target="_blank" rel="noopener"><i class="bi bi-github me-1"></i>Ver GitHub</a>' +
        "</div>" +
      "</div>";
  }

  // ---------- Animación al hacer scroll ----------
  document.querySelectorAll(".seccion .container > *:not(#lista-proyectos)").forEach(function (el) {
    el.classList.add("aparecer");
  });
  const elementos = document.querySelectorAll(".aparecer");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    elementos.forEach(function (el) { obs.observe(el); });
  } else {
    elementos.forEach(function (el) { el.classList.add("visible"); });
  }

  // ---------- Copiar email ----------
  const toastEl = document.getElementById("toast-copiado");
  document.querySelectorAll("[data-copiar]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const texto = btn.getAttribute("data-copiar");
      const avisar = function () { bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2000 }).show(); };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(texto).then(avisar).catch(function () {});
      }
    });
  });
})();
