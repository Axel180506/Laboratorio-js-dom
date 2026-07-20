# Registro de estudiantes

Aplicación web que permite registrar, editar, eliminar, buscar y filtrar estudiantes de forma dinámica, sin recargar la página, usando JavaScript puro para manipular el DOM y Bootstrap para los estilos.

## Estructura del proyecto

```
index.html   Estructura de la página, formulario, tabla y modal
app.js       Lógica de la aplicación
README.md    Este documento
```

## Cómo ejecutar el proyecto

Basta con abrir el archivo index.html en el navegador. No se necesita instalar nada ni levantar un servidor, ya que Bootstrap y Toastify se cargan directamente desde un CDN.

## Funcionalidades

### Registro de estudiantes

El formulario captura nombre, carrera y semestre. Al pulsar Agregar estudiante se valida que ningún campo esté vacío, se genera un identificador único para el nuevo registro y se agrega al arreglo global que guarda todos los estudiantes. La tabla se redibuja automáticamente después de cada cambio y el contador de total de estudiantes se actualiza en el mismo momento.

### Edición de estudiantes

El botón Editar de cada fila carga los datos de ese estudiante en el formulario y cambia el texto del botón principal a Guardar cambios. Al confirmar, el registro original se actualiza con los nuevos valores en lugar de crear uno duplicado, y la aplicación vuelve a su estado normal de agregar un estudiante nuevo.

### Eliminación de estudiantes

El botón Eliminar pide confirmación antes de borrar un registro. Si el usuario cancela, se muestra una notificación indicando que la eliminación fue cancelada. Si confirma, el estudiante se elimina del arreglo y se muestra una notificación de éxito con su nombre.

### Ver información en formato JSON

Cada fila tiene un botón que muestra el JSON de ese estudiante en particular dentro de un modal. También existe un botón general que muestra el JSON de todos los estudiantes registrados, o un mensaje indicando que no hay estudiantes si la lista está vacía.

### Búsqueda y filtro

El campo de búsqueda permite encontrar estudiantes por nombre, carrera o semestre, sin distinguir mayúsculas de minúsculas. El filtro por carrera se genera automáticamente a partir de las carreras que tienen al menos un estudiante registrado, y permite mostrar solo los estudiantes de la carrera seleccionada.

### Limpiar tabla

El botón Limpiar tabla borra todos los estudiantes registrados, reinicia el contador y los filtros, y deja la aplicación lista para empezar de nuevo.

## Notificaciones

Todos los mensajes de la aplicación, como agregar, editar, eliminar, cancelar o limpiar, se muestran mediante Toastify en la esquina superior derecha de la pantalla. Cada tipo de mensaje tiene un color distinto: verde para éxito, amarillo para advertencia, azul para información y gris para acciones neutras como limpiar la tabla.

## Delegación de eventos

En lugar de asignar un listener a cada botón de cada fila, la aplicación registra un único listener en el cuerpo de la tabla que identifica sobre qué botón se hizo clic según su clase y su identificador. Gracias a esto, los botones de las filas que se crean después de cargar la página funcionan sin necesidad de configuración adicional.

## Tecnologías utilizadas

- HTML5
- JavaScript
- Bootstrap 5, para el formulario, la tabla y el modal
- Toastify, para las notificaciones
