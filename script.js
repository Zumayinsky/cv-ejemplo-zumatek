// Información ficticia para la demostración
const baseDeDatos = {
    "formacion": {
        "titulo": "🎓 Formación Académica",
        "contenido": `
            <ul>
                <li><b>Maestría en Arquitectura:</b> Univ. de Guanajuato (2021).</li>
                <li><b>Lic. en Arquitectura:</b> Tec de Monterrey (2015-2020).</li>
                <li><b>Certificación BIM:</b> Autodesk Pro Center.</li>
            </ul>`
    },
    "trayectoria": {
        "titulo": "💼 Trayectoria Profesional",
        "contenido": `
            <ul>
                <li><b>Director de Obra:</b> Proyectos "Bajío Real" (2023).</li>
                <li><b>Consultor Urbano:</b> Municipio de Irapuato (2021-2022).</li>
                <li><b>Arquitecto Jr:</b> Despacho Arquitectos & Co.</li>
            </ul>`
    },
    "habilidades": {
        "titulo": "🛠️ Habilidades y Software",
        "contenido": `
            <ul>
                <li><b>Diseño 3D:</b> AutoCAD, SketchUp, Revit.</li>
                <li><b>Renders:</b> Lumion & V-Ray Avanzado.</li>
                <li><b>Idiomas:</b> Inglés Profesional (C1).</li>
            </ul>`
    }
};

function abrirModal(id) {
    const modal = document.getElementById('customModal');
    const body = document.getElementById('modal-body');
    const info = baseDeDatos[id];

    body.innerHTML = `<h2>${info.titulo}</h2>${info.contenido}`;
    modal.style.display = "flex";
}

function cerrarModal() {
    document.getElementById('customModal').style.display = "none";
}

// Cerrar si hacen click afuera de la caja
window.onclick = function(event) {
    const modal = document.getElementById('customModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}