async function cargarRegalos() {
    try {
        const respuesta = await fetch("http://localhost:3000/api/regalos");
        const datos = await respuesta.json();

        const tabla = document.getElementById("tabla-regalos");

        tabla.innerHTML = `
            <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Categoría</th>
                <th>Fecha entrega</th>
            </tr>
        `;

        datos.forEach(regalo => {
            tabla.innerHTML += `
                <tr>
                    <td>${regalo.id}</td>
                    <td>${regalo.nombre}</td>
                    <td>${regalo.descripcion}</td>
                    <td>${regalo.precio}</td>
                    <td>${regalo.categoria}</td>
                    <td>${new Date(regalo.fecha_entrega).toLocaleDateString()}</td>
                </tr>
            `;
        });

    } catch (error) {
        console.error("Error cargando regalos:", error);
    }
}

cargarRegalos();
