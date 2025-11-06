document.addEventListener("DOMContentLoaded", mostrarNotas);

    const btnGuardar = document.getElementById("guardar");
    const btnBorrarTodo = document.getElementById("borrarTodo");

    btnGuardar.addEventListener("click", guardarNota);
    btnBorrarTodo.addEventListener("click", borrarTodo);

    function guardarNota() {
      const titulo = document.getElementById("titulo").value.trim();
      const texto = document.getElementById("contenido").value.trim();

      if (!titulo || !texto) {
        alert("Por favor, completa ambos campos.");
        return;
      }

      let notas = JSON.parse(localStorage.getItem("notas")) || [];
      const nuevaNota = { titulo, texto };
      notas.push(nuevaNota);
      localStorage.setItem("notas", JSON.stringify(notas));

      document.getElementById("titulo").value = "";
      document.getElementById("contenido").value = "";
      mostrarNotas();
    }

    function mostrarNotas() {
      const contenedor = document.getElementById("notas");
      contenedor.innerHTML = "";

      const notas = JSON.parse(localStorage.getItem("notas")) || [];

      notas.forEach((nota, index) => {
        const div = document.createElement("div");
        div.className = "col-12";

        div.innerHTML = `
          <div class="border p-3 rounded">
            <h5>${nota.titulo}</h5>
            <p>${nota.texto}</p>
            <div class="d-flex justify-content-start">
              <button class="btn btn-warning btn-sm me-2" onclick="editarNota(${index})">Editar</button>
              <button class="btn btn-danger btn-sm" onclick="eliminarNota(${index})">Eliminar</button>
            </div>
          </div>
        `;
        contenedor.appendChild(div);
      });
    }

    function eliminarNota(index) {
      let notas = JSON.parse(localStorage.getItem("notas")) || [];
      notas.splice(index, 1);
      localStorage.setItem("notas", JSON.stringify(notas));
      mostrarNotas();
    }

    function borrarTodo() {
      if (confirm("¿Seguro que querés eliminar todas las notas?")) {
        localStorage.removeItem("notas");
        mostrarNotas();
      }
    }

    function editarNota(index) {
      let notas = JSON.parse(localStorage.getItem("notas")) || [];
      const nota = notas[index];
      document.getElementById("titulo").value = nota.titulo;
      document.getElementById("contenido").value = nota.texto;
      notas.splice(index, 1);
      localStorage.setItem("notas", JSON.stringify(notas));
      mostrarNotas();
    }