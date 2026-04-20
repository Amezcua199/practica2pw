let productos = JSON.parse(localStorage.getItem('productos')) || [];

function guardarProducto(event) {
    event.preventDefault();
    const idProducto = document.getElementById('id-producto').value.trim();
    const nombreProducto = document.getElementById('nombre-producto').value.trim();
    const departamentoProducto = document.getElementById('departamento-producto').value.trim();

    const idExiste = productos.some(p => p.id === idProducto);
    if (idExiste) {
        alert("Por favor introduce un ID que no haya sido registrado antes");
        return;
    }

    if (!idProducto || !nombreProducto || departamentoProducto === "Selecciona un departamento") {
        alert("Por favor, rellena todos los campos");
        return;
    } else {   
        const nuevoProducto = {
            id: idProducto,
            nombre: nombreProducto,
            departamento: departamentoProducto,
        }

        console.log(nuevoProducto);
        productos.push(nuevoProducto);
        localStorage.setItem('productos', JSON.stringify(productos));
        alert("Producto agregado exitosamente");
        document.getElementById('formulario-registro').reset();
        renderizar(productos);

    }
}

function filtrar(departamento) {
    let productosFiltrados = [];
    if(productos.length === 0) {
        alert("No hay productos registrados");
        return;
    }
    const checkbox = document.getElementById('btn-check-show');
    const label = document.getElementById('label-toggle');
    checkbox.checked = true; 
    label.innerText = "Ocultar lista";
    label.classList.replace('btn-info', 'btn-danger');
    if (departamento === 'todos') {
        productosFiltrados = [...productos];
    } else {
        productosFiltrados = productos.filter(p => p.departamento === departamento);
    }
    renderizar(productosFiltrados);
    if (productosFiltrados.length === 0 && departamento !== 'todos') {
        alert('No hay productos registrados en este departamento');
    }
}

function renderizar(lista) {
    const cuerpo = document.getElementById('tabla-cuerpo');
    const contenedor = document.getElementById('container-listar');
    cuerpo.innerHTML = '';
    if (lista.length > 0) {
        contenedor.classList.remove('d-none');
        lista.forEach(p => {
            cuerpo.innerHTML += `
                <tr>
                    <td class="ps-3 fw-bold">#${p.id}</td>
                    <td>${p.nombre}</td>
                    <td>
                        <span class="badge ${badgeColor(p.departamento)}">
                            ${p.departamento}
                        </span>
                    </td>
                    <td class="text-center">
                        <button class="btn btn-sm btn-danger" onclick="eliminarProducto('${p.id}')">Eliminar producto</button>
                    </td>
                </tr>
            `;
        });
    } else {
        contenedor.classList.add('d-none');
    }
}

function badgeColor(departamento) {
    switch(departamento) {
        case 'Frutas': return 'bg-success';
        case 'Verduras': return 'bg-warning text-dark';
        case 'Lácteos': return 'bg-primary';
        default: return 'bg-secondary';
    }
}

function eliminarProducto(id) {
    if (!confirm("¿Estás seguro de que deseas eliminar este producto?")) {
        return;
    }
    productos = productos.filter(p => p.id !== id);
    localStorage.setItem('productos', JSON.stringify(productos));
    renderizar(productos);
    alert("Producto eliminado correctamente.");
}

function toggleLista() {
    const contenedor = document.getElementById('container-listar');
    const checkbox = document.getElementById('btn-check-show');
    const label = document.getElementById('label-toggle');
    if(productos.length === 0) {
        alert("No hay productos registrados");
        return;
    }

    if (checkbox.checked) {
        contenedor.classList.remove('d-none');
        label.innerText = "Ocultar lista";
        label.classList.replace('btn-info', 'btn-danger');
    } else {
        contenedor.classList.add('d-none');
        label.innerText = "Mostrar lista";
        label.classList.replace('btn-danger', 'btn-info');
    }
}

renderizar(productos);