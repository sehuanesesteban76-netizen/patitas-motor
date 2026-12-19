const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: [
                        {
                            nombre: "Oftalmología",
                            servicios: [
                                { nombre: "Examen ocular", precio: 95000 }
                            ],
                            subcategorias: []
                        }
                    ]
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
}


function contarServicios(categoria) {
    let total = categoria.servicios.length

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria)
    }

    return total
}


function listarCatalogo(categoria, nivel = 0) {
    const sangriaCategoria = " ".repeat(nivel * 2)
    console.log(`${sangriaCategoria}${categoria.nombre}`)

    const sangriaServicio = " ".repeat((nivel + 1) * 2)

    for (const servicio of categoria.servicios) {
        console.log(`${sangriaServicio}- ${servicio.nombre}: $${servicio.precio}`)
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1)
    }
}

function profundidad(categoria) {
    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    let profundidadMaxima = 0;

    for (const subcategoria of categoria.subcategorias) {
        const profundidadSubcategoria = profundidad(subcategoria);

        if (profundidadSubcategoria > profundidadMaxima) {
            profundidadMaxima = profundidadSubcategoria;
        }
    }

    return profundidadMaxima + 1;
}

function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);

        if (encontrado !== null) {
            return encontrado;
        }
    }

    return null;
}


function rutaDeServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const rutaSubcategoria = rutaDeServicio(subcategoria, nombre);

        if (rutaSubcategoria !== null) {
            return [categoria.nombre, ...rutaSubcategoria];
        }
    }

    return null;
}

function sumarPrecios(categoria) {
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }

    return total;
}

function precioPaquete(categoria) {
    const total = sumarPrecios(categoria);
    return total * 0.9;
}

function serviciosEnRango(categoria, min, max) {
    const serviciosEncontrados = [];

    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            serviciosEncontrados.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const serviciosSubcategoria =
            serviciosEnRango(subcategoria, min, max);

        for (const servicio of serviciosSubcategoria) {
            serviciosEncontrados.push(servicio);
        }
    }

    return serviciosEncontrados;
}

module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
}