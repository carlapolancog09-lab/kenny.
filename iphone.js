// iphone.js - Biblioteca web personalizada para la página Apple

// ---- FUNCIÓN PRINCIPAL DEL CUESTIONARIO ----
function enviarFormulario() {
  const producto = document.getElementById("producto").value;
  const color = document.getElementById("color").value.trim();
  const presupuesto = document.getElementById("presupuesto").value.trim();
  const resultado = document.getElementById("resultado");

  // Validaciones básicas
  if (!color || !presupuesto) {
    resultado.innerHTML = "<p style='color:red;'>Por favor, completa todos los campos.</p>";
    return;
  }

  // Mensaje de respuesta dinámica
  let mensaje = `
    <h3>Gracias por tu respuesta 💬</h3>
    <p>Te interesa un <strong>${producto}</strong> en color <strong>${color}</strong>.</p>
    <p>Tu presupuesto aproximado es de <strong>$${presupuesto} USD</strong>.</p>
  `;

  // Sugerencias automáticas
  if (producto === "iPhone" && presupuesto < 600) {
    mensaje += "<p>📱 Te recomendamos el <strong>iPhone SE</strong>, compacto y económico.</p>";
  } else if (producto === "iPad" && presupuesto < 700) {
    mensaje += "<p>✨ El <strong>iPad Air</strong> podría ser ideal para ti.</p>";
  } else if (producto === "MacBook" && presupuesto < 1200) {
    mensaje += "<p>💻 Prueba el <strong>MacBook Air M3</strong>, ligero y potente.</p>";
  } else {
    mensaje += "<p>🔥 Puedes explorar los modelos más nuevos en nuestra sección de productos.</p>";
  }

  resultado.innerHTML = mensaje;
  resultado.style.background = "#f3f3f3";
  resultado.style.padding = "15px";
  resultado.style.borderRadius = "10px";
  resultado.style.marginTop = "15px";
}

// ---- EFECTO DE SCROLL SUAVE ----
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener("click", function(e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute("href"));
    destino.scrollIntoView({
      behavior: "smooth"
    });
  });
});


// ---- MENSAJE DE BIENVENIDA AUTOMÁTICO ----
window.addEventListener("load", () => {
  console.log("📢 Bienvenido a la página Apple | Proyecto Académico");
});
