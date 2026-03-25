let carrito = [];
let total = 0;
let ventas = JSON.parse(localStorage.getItem("ventas")) || [];

function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;
    renderCarrito();
}

function renderCarrito() {
    let lista = document.getElementById("carrito");
    lista.innerHTML = "";

    carrito.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            ${item.nombre} - ${item.precio} Bs
            <button onclick="eliminar(${index})">X</button>
        `;
        lista.appendChild(li);
    });

    document.getElementById("total").textContent = "Total: " + total + " Bs";
}

function eliminar(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    renderCarrito();
}

function comprar() {
    let nombre = prompt("Nombre del cliente:");
    let metodo = prompt("Método de pago (QR / Efectivo / Tarjeta):");
    let descripcion = prompt("Descripción de la compra:");

    let venta = {
        cliente: nombre,
        total: total,
        metodo: metodo,
        descripcion: descripcion,
        fecha: new Date().toLocaleString()
    };

    ventas.push(venta);
    localStorage.setItem("ventas", JSON.stringify(ventas));

    alert("Compra registrada");

    carrito = [];
    total = 0;
    renderCarrito();
}

// LOGIN
function abrirLogin() {
    document.getElementById("loginAdmin").style.display = "block";
}

function verificarLogin() {
    let pass = document.getElementById("password").value;

    if (pass === "admin123") {
        document.getElementById("loginAdmin").style.display = "none";
        mostrarInforme();
    } else {
        alert("Contraseña incorrecta");
    }
}

function mostrarInforme() {
    document.getElementById("panelInforme").style.display = "block";

    let lista = document.getElementById("listaInforme");
    lista.innerHTML = "";

   ventas.forEach((v, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
        <div class="venta-card">
            <p><strong>Cliente:</strong> ${v.cliente}</p>
            <p><strong>Pago:</strong> ${v.metodo}</p>
            <p><strong>Total:</strong> ${v.total} Bs</p>
            <p><strong>Descripción:</strong> ${v.descripcion}</p>
            <p><strong>Fecha:</strong> ${v.fecha}</p>

            <div class="acciones">
                <button onclick="editarVenta(${index})">Editar</button>
                <button onclick="eliminarVenta(${index})">Borrar</button>
            </div>
        </div>
    `;

    lista.appendChild(li);
    });
}

function cerrarInforme() {
    document.getElementById("panelInforme").style.display = "none";
}

// EXPORTAR A EXCEL (CSV)
function exportarExcel() {
    let contenido = "Cliente,Metodo,Total,Descripcion,Fecha\n";

    ventas.forEach(v => {
        contenido += `${v.cliente},${v.metodo},${v.total},${v.descripcion},${v.fecha}\n`;
    });

    let blob = new Blob([contenido], { type: "text/csv;charset=utf-8;" });
    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "reporte_ventas.csv";
    link.click();
}

// BORRAR REGISTROS DEL DÍA
function borrarHoy() {
    let hoy = new Date().toLocaleDateString();

    ventas = ventas.filter(v => {
        return !v.fecha.includes(hoy);
    });

    localStorage.setItem("ventas", JSON.stringify(ventas));

    alert("Registros de hoy eliminados");
    mostrarInforme();
}

function eliminarVenta(index) {
    if (confirm("¿Eliminar esta venta?")) {
        ventas.splice(index, 1);
        localStorage.setItem("ventas", JSON.stringify(ventas));
        mostrarInforme();
    }
}

function editarVenta(index) {
    let v = ventas[index];

    let nuevoNombre = prompt("Editar cliente:", v.cliente);
    let nuevoMetodo = prompt("Editar método de pago:", v.metodo);
    let nuevaDescripcion = prompt("Editar descripción:", v.descripcion);

    ventas[index] = {
        ...v,
        cliente: nuevoNombre,
        metodo: nuevoMetodo,
        descripcion: nuevaDescripcion
    };

    localStorage.setItem("ventas", JSON.stringify(ventas));
    mostrarInforme();
}

