const inventarioLibros = [
    {
        titulo: "El mundo y sus demonios",
        autor: "Carl Sagan",
        disponible: false
    },
    {
        titulo: "El universo en una cascara de nuez",
        autor: "Stephen Hawking",
        disponible: true
    },
    {
        titulo: "De animales a dioses",
        autor: "Yuval Noah Harari",
        disponible: true
    }
];

let op = 0;

do {
    alert("Bienvenido a la Biblioteca del Cosmos");
    op = parseInt(prompt("¿Qué deseas hacer?\n1. Agregar libro\n2. Salir"));

    switch (op) {
        case 1: {
            const titulo = prompt("Ingresa el nombre del libro:");
            const autor = prompt("Ingresa el nombre del autor:");
            const disponibilidad = prompt("¿Está disponible? (si / no)").toLowerCase().trim();

            const disponible = disponibilidad === "si" || disponibilidad === "sí" || disponibilidad === "true";

            inventarioLibros.push({
                titulo: titulo,
                autor: autor,
                disponible: disponible
            });

            alert(`Libro "${titulo}" agregado. Estado disponible: ${disponible}`);
            break;
        }

        case 2:
            alert("¡Gracias por visitar la Biblioteca del Cosmos! Hasta pronto.");
            break;

        default:
            alert("Opción no válida. Por favor elige 1 o 2.");
            break;
    }
} while (op !== 3);