// main.js - centralizado
console.log("El Sabor de la Noche — scripts activos");

/* Reserva: interceptar submit y mostrar SweetAlert2 */
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("reservaForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // recolectar datos (opcionales para mostrar)
      const nombre = document.getElementById("nombre")?.value || "";
      const fecha = document.getElementById("fecha")?.value || "";
      const hora = document.getElementById("hora")?.value || "";
      const personas = document.getElementById("personas")?.value || "";

      // Mostrar SweetAlert2 (asegúrate de haber incluido el script en reserva.html)
      if (window.Swal) {
        Swal.fire({
          icon: 'success',
          title: '¡Reservación con éxito!',
          html: `<strong>${nombre}</strong><br>Fecha: ${fecha} • Hora: ${hora} • Personas: ${personas}`,
          confirmButtonColor: '#f37021'
        }).then(() => {
          // opcional: limpiar formulario
          form.reset();
          // redirigir a inicio si deseas:
          // window.location.href = "index.html";
        });
      } else {
        alert("Reservación con éxito.");
        form.reset();
      }
    });
  }
});
