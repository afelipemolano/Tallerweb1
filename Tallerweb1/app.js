const inventarioLibros = [

 {
        titulo: "El mundo y sus demonios",
        autor: "Carl Sagan",
        disponible: true
    },
    {
        titulo: "El universo en una cáscara de nuez",
        autor: "Stephen Hawking",
        disponible: false
    },
    {
        titulo: "De animales a dioses",
        autor: "Yuval Noah Harari",
        disponible: true
    }
        {
        titulo: "Introduction to Cosmology",
        autor: "Barbara Ryden",
        disponible: true
    }
];

    let opcion;

    do {
        opcion = prompt("Menú de biblioteca\n 1.Ingresar un libro\n 2. Pedir un libro\n3. Salir"
        );

        if (opcion === "1") {
            const titulo = prompt("Ingrese el título del libro:");
            const autor = prompt("Ingrese el autor del libro:");
            const disponibilidad = prompt("¿El libro está disponible?\n1. Sí\n2. No");


            if (disponibilidad === "1" || disponibilidad === "2") {
                const disponible = disponibilidad === "1";
                inventarioLibros.push({ titulo, autor, disponible });
                alert(`El libro "${titulo}" fue agregado al inventario.`);
            } else {
                alert("Seleccione 1 para Sí o 2 para No.");
            }
        } else if (opcion === "2") {
            const librosDisponibles = inventarioLibros.filter(libro => libro.disponible);

            if (librosDisponibles.length === 0) {
                alert("No hay libros disponibles en este momento.");
            } else {
                const { titulo, autor } = librosDisponibles[0];
                alert(`Te recomendamos llevar "${titulo}" de ${autor}.`);

                const lista = librosDisponibles.map((libro, posicion) => `${posicion + 1}. ${libro.titulo} - ${libro.autor}`).join("\n");
                const seleccion = parseInt( prompt(`Seleccione el número del libro que desea pedir:\n${lista}`))-1;

                if ( seleccion >= 0 && seleccion < librosDisponibles.length) {
                    const { titulo: tituloPrestado, autor: autorPrestado } = librosDisponibles[seleccion];
                    librosDisponibles[seleccion].disponible = false;
                    alert(`Pidió "${tituloPrestado}" de ${autorPrestado}.`);
                } else {
                    alert("Selección no válida.");
                }
            }
        } else if (opcion !== "3") {
            alert("Opción no válida");
        }
    } while (opcion !== "3");

