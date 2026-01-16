// Variables globales
let personajesCache = null;
let llamadasAPI = 0;

// Elementos del DOM
const btnObtenerPersonajes = document.getElementById('btnObtenerPersonajes');
const btnMostrarLista = document.getElementById('btnMostrarLista');
const btnAgruparEspecie = document.getElementById('btnAgruparEspecie');
const btnMostrarFicha = document.getElementById('btnMostrarFicha');
const estadoCarga = document.getElementById('estadoCarga');
const resultado = document.getElementById('resultado');

// Event Listeners
btnObtenerPersonajes.addEventListener('click', obtenerPersonajes);
btnMostrarLista.addEventListener('click', mostrarListaPersonajes);
btnAgruparEspecie.addEventListener('click', agruparPorEspecie);
btnMostrarFicha.addEventListener('click', mostrarFichaPersonaje);

// Función para obtener personajes de la API
async function obtenerPersonajes() {
    // Si ya tenemos datos guardados, no llamar a la API de nuevo
    if (personajesCache !== null) {
        estadoCarga.textContent = 'Datos cargados desde memoria local (sin llamar a la API)';
        estadoCarga.className = 'estado-carga cache';
        habilitarBotones();
        console.log('Datos obtenidos desde cache');
        return;
    }

    // Primera vez: llamar a la API
    try {
        estadoCarga.textContent = 'Cargando datos...';
        estadoCarga.className = 'estado-carga cargando';
        resultado.innerHTML = '';

        const respuesta = await fetch('https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10');
        
        if (!respuesta.ok) {
            throw new Error('Error al cargar datos');
        }

        const datos = await respuesta.json();
        personajesCache = datos;
        llamadasAPI++;

        console.log('Datos obtenidos:', datos);
        console.log('Llamadas a la API:', llamadasAPI);

        estadoCarga.textContent = 'Datos cargados correctamente';
        estadoCarga.className = 'estado-carga exito';

        habilitarBotones();

    } catch (error) {
        console.error('Error:', error);
        estadoCarga.textContent = 'Error al cargar datos';
        estadoCarga.className = 'estado-carga error';
    }
}

function habilitarBotones() {
    btnMostrarLista.disabled = false;
    btnAgruparEspecie.disabled = false;
    btnMostrarFicha.disabled = false;
}

// Mostrar lista de personajes
function mostrarListaPersonajes() {
    if (!personajesCache) {
        alert('Primero debes obtener los personajes');
        return;
    }

    let html = '<h2>Lista de Personajes</h2>';
    html += '<ul class="lista-personajes">';

    personajesCache.forEach(personaje => {
        html += `
            <li>
                ID: ${personaje.id} - Nombre: ${personaje.name} - Especie: ${personaje.species}
            </li>
        `;
    });

    html += '</ul>';
    resultado.innerHTML = html;
}

// Agrupar personajes por especie
function agruparPorEspecie() {
    if (!personajesCache) {
        alert('Primero debes obtener los personajes');
        return;
    }

    // Agrupar usando reduce
    const grupos = personajesCache.reduce((acumulador, personaje) => {
        const especie = personaje.species;
        if (!acumulador[especie]) {
            acumulador[especie] = [];
        }
        acumulador[especie].push(personaje);
        return acumulador;
    }, {});

    // Ordenar alfabéticamente
    const especiesOrdenadas = Object.keys(grupos).sort();

    let html = '<h2>Agrupación por Especie</h2>';

    especiesOrdenadas.forEach(especie => {
        html += `
            <div class="grupo-especie">
                <h3>${especie}</h3>
                <ul>
        `;

        grupos[especie].forEach(personaje => {
            html += `<li>- ${personaje.name} (ID: ${personaje.id})</li>`;
        });

        html += `
                </ul>
            </div>
        `;
    });

    resultado.innerHTML = html;
}

// Mostrar ficha de personaje
function mostrarFichaPersonaje() {
    if (!personajesCache) {
        alert('Primero debes obtener los personajes');
        return;
    }

    let html = '<h2>Ficha de Personaje</h2>';
    html += '<div class="selector-personaje">';
    html += '<label for="selectPersonaje">Selecciona un personaje:</label>';
    html += '<select id="selectPersonaje">';
    
    personajesCache.forEach(personaje => {
        html += `<option value="${personaje.id}">${personaje.name}</option>`;
    });

    html += '</select>';
    html += '</div>';
    html += '<div id="fichaContainer"></div>';

    resultado.innerHTML = html;

    mostrarFichaSeleccionada(personajesCache[0].id);

    document.getElementById('selectPersonaje').addEventListener('change', (e) => {
        mostrarFichaSeleccionada(parseInt(e.target.value));
    });
}

function mostrarFichaSeleccionada(id) {
    const personaje = personajesCache.find(p => p.id === id);
    
    if (!personaje) {
        return;
    }

    const html = `
        <div class="ficha-personaje">
            <img src="${personaje.image}" alt="${personaje.name}">
            <div class="ficha-info">
                <h2>${personaje.name}</h2>
                <p><strong>ID:</strong> ${personaje.id}</p>
                <p><strong>Especie:</strong> ${personaje.species}</p>
            </div>
        </div>
    `;

    document.getElementById('fichaContainer').innerHTML = html;
}