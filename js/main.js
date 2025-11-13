// main.js 
console.log("El Sabor de la Noche — scripts activos");
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("reservaForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const nombre = document.getElementById("nombre")?.value || "";
      const fecha = document.getElementById("fecha")?.value || "";
      const hora = document.getElementById("hora")?.value || "";
      const personas = document.getElementById("personas")?.value || "";

      if (window.Swal) {
        Swal.fire({
          icon: 'success',
          title: '¡Reservación con éxito!',
          html: `<strong>${nombre}</strong><br>Fecha: ${fecha} • Hora: ${hora} • Personas: ${personas}`,
          confirmButtonColor: '#f37021'
        }).then(() => {
          form.reset();
        });
      } else {
        alert("Reservación con éxito.");
        form.reset();
      }
    });
  }
});
