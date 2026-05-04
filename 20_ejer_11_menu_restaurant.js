function pedirPedido() {

  const menu = [
    { letra: "a", nombre: "Hamburguesa de ternera", precio: 10.50 },
    { letra: "b", nombre: "Pizza 4 quesos", precio: 12.85 },
    { letra: "c", nombre: "Ensalada variada", precio: 8.95 },
    { letra: "d", nombre: "Spaghetti carbonara", precio: 15.80 },
    { letra: "e", nombre: "Pollo con patatas", precio: 14.50 },
    { letra: "f", nombre: "Sopa de verduras", precio: 7.25 },
    { letra: "g", nombre: "Tarta de chocolate", precio: 6.50 },
    { letra: "h", nombre: "Helado de vainilla", precio: 5.00 },
    { letra: "i", nombre: "Coca-Cola", precio: 2.50 },
    { letra: "j", nombre: "Agua", precio: 1.50 },
    { letra: "k", nombre: "Café", precio: 1.75 },
    { letra: "l", nombre: "Té", precio: 1.85 }
  ];

  let seleccion = prompt("¿Qué deseas pedir? (ej: a,b,c)");
  let opciones = seleccion.split(",");
  let total = 0;
  let ticket = "<h3>🧾 Ticket</h3><ul>";

  // recorrer con FOR
  for (let i = 0; i < opciones.length; i++) {
    let opcion = opciones[i].trim();

    for (let j = 0; j < menu.length; j++) {
      if (menu[j].letra === opcion) {
        ticket += `<li>${menu[j].nombre} - ${menu[j].precio}€</li>`;
        total += menu[j].precio;
      }
    }
  }

  ticket += "</ul>";
  ticket += `<strong>Total: ${total.toFixed(2)} €</strong>`;

  document.getElementById("ticket").innerHTML = ticket;
}