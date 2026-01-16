# Rick and Morty API - Actividad de Consumo de API REST

## Descripción

Aplicación web que consume la API de Rick and Morty para obtener información de los primeros 10 personajes de la serie
## Características

### Funcionalidades implementadas:

1. **Obtener Personajes de la API**
   - Consume el endpoint: `https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10`
   - Optimización: Solo llama a la API la primera vez
   - Las llamadas subsecuentes usan datos almacenados en memoria

2. **Mostrar Lista de Personajes**
   - Muestra los 10 primeros personajes con: ID, Nombre y Especie
   - Formato de lista ordenada y legible

3. **Agrupar por Especie**
   - Agrupa los personajes según su especie
   - Ordenación alfabética de las especies
   - Muestra cada personaje dentro de su grupo

4. **Ficha Individual de Personaje**
   - Selector desplegable para elegir personaje
   - Muestra información detallada incluyendo imagen
   - Datos adicionales: Estado, Género, Origen, Ubicación

## Cómo usar

1. Abre el archivo `index.html` en tu navegador web
2. Haz clic en "📡 Obtener Personajes de la API" (primera vez: llama a la API)
3. Usa los botones habilitados para:
   - Ver la lista completa
   - Agrupar por especie
   - Ver fichas individuales
4. Si vuelves a hacer clic en "Obtener Personajes", verás que usa el caché local