# Examen - Consumo de API REST con React

## 1. ¿Explica tu flujo para el manejo de la petición, desde que se genera hasta que se renderiza?
El flujo comienza cuando `App.jsx` se muestra en el navegador. En ese momento, con un `useEffect` se activa un estado de carga (`loading: true`). Aquí, se llama `getCountries()` que es justo la llamada a la API.

El servicio hace la petición HTTP asíncrona con Axios (versión 1.14.0 porque me dió miedo lo del hackeo) y devuelve un objeto de respuesta (`{ok: true, data}` o `{ok: false, error}`). Al recibir esto de vuelta en `App.jsx`, el estado de carga pasa a `false`. Si la petición fue exitosa (`ok: true`), los datos se guardan en `countries` y se le pasan a `Pagination`. Finalmente, la Paginación recorta los datos de 12 en 12 y mapea cada elemento iterando sobre `CountryCard` para mostrar información en pantalla.

## 2. ¿Explica qué archivos y/o directorios creaste y cuál es su función?
Creé la siguiente estructura:
* **`src/services/`**: Directorio para hacer las peticiones a la API.
    * `ServicioPaises.js`: Su única función es usar Axios para obtener los datos de la API de países y retornar un objeto, indicando si hubo éxito o error.
* **`src/components/`**: Directorio para los componentes reutilizables de la interfaz.
    * `CountryCard.jsx`: Recibe los datos de un solo país y se encarga únicamente de mostrarlos (nombre, capital, moneda).
    * `Pagination.jsx`: Recibe todos los datos, gestiona el mostrar un máximo de 12 elementos por página, e incluye los botones de navegación.

## 3. ¿Por qué la petición con axios va en el servicio y la validación del ok va en el componente?
Para separar responsabilidades. La parte de servicios debe ser aparte de la interfaz visual; su único trabajo es traer los datos y atrapar fallas de red, solo es un mensajero. 

La validación del `ok` va en el componente (`App.jsx`) porque este es la parte visual del programa. Es el componente el que necesita evaluar ese resultado
para saber que mostrar al usuario final.



* ## Comnetarios adicionales *
El proceso de la estructura no me pareció complicado y sentí que se entendió la idea principal, sin embargo me fue dificil la parte de la paginación y sobre todo los calculos para unicamente mostrar 12 países por página, por lo que tuve que consultar a la IA para solucionar esa parte. 