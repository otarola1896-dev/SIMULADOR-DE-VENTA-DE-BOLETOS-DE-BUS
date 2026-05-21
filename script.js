let economico = 0, semiCama = 0, cama = 0, vip = 0;
let totalBoletos = 0, totalDinero = 0;

function comprar() {
    let continuar;

    do {
        let opcion = prompt("Seleccione categoría:\n1 = Económico (S/50)\n2 = Semi-Cama (S/70)\n3 = Cama (S/90)\n4 = VIP (S/120)");
        if (opcion === null) break; 

        let precio = 0, tipo = "";
        if (opcion === "1") { precio = 50; tipo = "eco"; }
        else if (opcion === "2") { precio = 70; tipo = "semi"; }
        else if (opcion === "3") { precio = 90; tipo = "cama"; }
        else if (opcion === "4") { precio = 120; tipo = "vip"; }
        else { alert("Opción inválida"); continue; } 

        let asientosDisponibles = 40 - totalBoletos;
        let cantidadInput = prompt("Asientos disponibles: " + asientosDisponibles + "\n¿Cuántos desea comprar?");
        if (cantidadInput === null) break;
        
        let cantidad = parseInt(cantidadInput);

        if (isNaN(cantidad) || cantidad <= 0 || cantidad > asientosDisponibles) {
            alert("Cantidad inválida o supera el stock disponible.");
            continue;
        }

        let subtotal = precio * cantidad;
        if (cantidad > 5) {
            subtotal = subtotal * 0.85;
        }

        if (tipo === "eco") economico += cantidad;
        else if (tipo === "semi") semiCama += cantidad;
        else if (tipo === "cama") cama += cantidad;
        else if (tipo === "vip") vip += cantidad;

        totalBoletos += cantidad;
        totalDinero += subtotal;

        if (totalBoletos < 40) {
            continuar = confirm("¿Desea realizar otra compra?");
        } else {
            alert("¡Se agotaron todos los asientos del bus!");
            continuar = false;
        }

    } while (continuar);


    document.getElementById("reporte").innerHTML = 
        "Económico: " + economico + "<br>" +
        "Semi-Cama: " + semiCama + "<br>" +
        "Cama: " + cama + "<br>" +
        "VIP: " + vip + "<br><br>" +
        "Total Vendidos: " + totalBoletos + " / 40<br>" +
        "Disponibles: " + (40 - totalBoletos) + "<br>" +
        "<strong>Total Recaudado: S/ " + totalDinero.toFixed(2) + "</strong>";
}