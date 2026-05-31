// --- CONFIGURACIÓN E INICIALIZACIÓN DE DATOS ---
// Cargamos datos existentes del almacenamiento del navegador o iniciamos vacíos si es la primera vez
let clientes = JSON.parse(localStorage.getItem('clientes')) || [
    { id: 1, documento: "8493021", nombre: "Carlos Mendoza", telefono: "71234567" },
    { id: 2, documento: "9403211", nombre: "Ana Rodríguez", telefono: "60812345" }
];

let prestamos = JSON.parse(localStorage.getItem('prestamos')) || [
    { id: "PR-101", cliente: "Carlos Mendoza", prenda: "Laptop HP Core i7", monto: 300, interes: 10, total: 330, estado: "Activo" },
    { id: "PR-102", cliente: "Ana Rodríguez", prenda: "Anillo de Oro 18K", monto: 136, interes: 10, total: 150, estado: "Mora" }
];

// Función para guardar los cambios automáticamente
function guardarEnLocalStorage() {
    localStorage.setItem('clientes', JSON.stringify(clientes));
    localStorage.setItem('prestamos', JSON.stringify(prestamos));
}

// --- EJECUCIÓN AL CARGAR LA PÁGINA ---
document.addEventListener("DOMContentLoaded", () => {
    renderizarTablas();

    // Detectar y configurar el Formulario de Clientes si estamos en esa página
    const formCliente = document.getElementById("formCliente");
    if (formCliente) {
        formCliente.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const nuevoCliente = {
                id: clientes.length + 1,
                documento: e.target.elements[0].value,
                nombre: e.target.elements[1].value,
                telefono: e.target.elements[2].value
            };

            clientes.push(nuevoCliente);
            guardarEnLocalStorage();
            renderizarTablas();
            e.target.reset(); // Limpia las casillas del formulario
            alert("✅ Cliente registrado con éxito");
        });
    }

    // Detectar y configurar el Formulario de Préstamos si estamos en esa página
    const formPrestamo = document.getElementById("formPrestamo");
    if (formPrestamo) {
        // Llenar el selector de clientes dinámicamente con los clientes reales
        const selectCliente = formPrestamo.querySelector("select");
        selectCliente.innerHTML = "";
        clientes.forEach(c => {
            selectCliente.innerHTML += `<option value="${c.nombre}">${c.nombre} (${c.documento})</option>`;
        });

        formPrestamo.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const clienteSeleccionado = e.target.elements[0].value;
            const prendaGarantia = e.target.elements[1].value;
            const montoPrestado = parseFloat(e.target.elements[2].value);
            const tasaInteres = parseFloat(e.target.elements[3].value);
            
            // Operación matemática para el Total: Monto + % de Interés
            const montoTotal = montoPrestado + (montoPrestado * (tasaInteres / 100));

            const nuevoPrestamo = {
                id: "PR-" + (100 + prestamos.length + 1),
                cliente: clienteSeleccionado,
                prenda: prendaGarantia,
                monto: montoPrestado,
                interes: tasaInteres,
                total: montoTotal.toFixed(2),
                estado: "Activo" // Todo préstamo nuevo inicia Activo
            };

            prestamos.push(nuevoPrestamo);
            guardarEnLocalStorage();
            renderizarTablas();
            e.target.reset();
            alert("💰 Contrato de Préstamo Prendario Generado");
        });
    }
});

// --- FUNCIÓN PARA MOSTRAR LOS DATOS EN LAS TABLAS HTML ---
function renderizarTablas() {
    // 1. Renderizar tabla en la vista de Clientes
    const tablaClientes = document.querySelector("table tbody");
    if (tablaClientes && document.title.includes("Clientes")) {
        tablaClientes.innerHTML = "";
        clientes.forEach(c => {
            tablaClientes.innerHTML += `
                <tr>
                    <td>${c.id}</td>
                    <td>${c.documento}</td>
                    <td>${c.nombre}</td>
                    <td>${c.telefono}</td>
                    <td><button style="background-color: #34495e; padding: 5px 10px;" onclick="eliminarCliente(${c.id})">Eliminar</button></td>
                </tr>
            `;
        });
    }

    // 2. Renderizar tabla en la vista de Préstamos
    if (tablaClientes && document.title.includes("Préstamos")) {
        tablaClientes.innerHTML = "";
        prestamos.forEach(p => {
            tablaClientes.innerHTML += `
                <tr>
                    <td>${p.id}</td>
                    <td>${p.cliente}</td>
                    <td>${p.prenda}</td>
                    <td>bs. ${p.monto}</td>
                    <td>${p.interes}%</td>
                </tr>
            `;
        });
    }

    // 3. Renderizar tabla en la vista de Reportes (con sus Badges de color)
    if (tablaClientes && document.title.includes("Reportes")) {
        tablaClientes.innerHTML = "";
        prestamos.forEach(p => {
            // Asignar clase CSS según el estado de la prenda/préstamo
            let claseBadge = p.estado.toLowerCase();
            
            tablaClientes.innerHTML += `
                <tr>
                    <td>${p.id}</td>
                    <td>${p.cliente}</td>
                    <td>${p.prenda}</td>
                    <td>bs. ${p.total}</td>
                    <td><span class="badge ${claseBadge}">${p.estado}</span></td>
                </tr>
            `;
        });
    }
}

// Funciones de utilidad para interactuar
function eliminarCliente(id) {
    clientes = clientes.filter(c => c.id !== id);
    guardarEnLocalStorage();
    renderizarTablas();
}