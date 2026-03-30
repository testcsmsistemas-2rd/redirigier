const linksContainer = document.getElementById("links");

fetch("/config.json")
  .then((res) => res.json())
  .then((data) => {
    const urls = Array.isArray(data.urls) ? data.urls : [];

    if (urls.length === 0) {
      linksContainer.textContent = "No hay URLs configuradas.";
      return;
    }

    urls.forEach((url, index) => {
      const link = document.createElement("a");
      link.className = "button";
      link.href = url;
      link.style.animationDelay = `${index * 0.08}s`;
      link.textContent = url.replace(/^https?:\/\//, "");
      link.addEventListener("click", (event) => {
        event.preventDefault();
        window.location.href = url;
      });
      linksContainer.appendChild(link);
    });
  })
  .catch(() => {
    linksContainer.textContent = "No se pudo cargar la configuracion.";
  });
