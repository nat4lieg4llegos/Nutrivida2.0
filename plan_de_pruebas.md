# Plan de Pruebas Unitarias — NutriVida (React)

   **Integrantes:** Natalie Gallegos y Renato Le Fort
<br />

**Asignatura:** DSY1104 Desarrollo Fullstack II — Experiencia 2
<br />

**Herramientas:** Vitest + React Testing Library (entorno jsdom)
<br />

**Comando para ejecutar:** `npm test` (o `npx vitest run` para una sola ejecución)
<br />

**Fecha de ejecución:** 29-11-2026

## Alcance

Se prueban los componentes y funcionalidades críticas de la tienda:

- **Catálogo:** tarjeta de producto, favoritos y búsqueda dinámica.
- **Compra:** cantidad de sesiones, total, carrito y complemento recomendado de cada plan.
- **Formularios:** validación del registro y del login.
- **Seguridad:** acceso privado al Panel de Control, login contra el backend (token JWT con rol ADMIN o USER) y registro de pacientes en la base de datos.
- **CRUD con el backend:** listar, crear, editar y eliminar planes a través de `ProductoService` (axios).
- **Integración:** mensaje cuando el backend no responde.
- **Enrutamiento:** ruta comodín 404.
- **Interacción:** carrusel de reseñas.

Todas las pruebas siguen el patrón **AAA**: Arrange (preparar), Act (ejecutar), Assert (verificar).

Las pruebas no necesitan el backend encendido: `ProductoService` y `AuthService` se reemplazan con `vi.mock` por un backend simulado con los mismos 4 planes que inserta Flyway.

## Casos de prueba

| ID | Componente / Descripción | Caso de Prueba (it) | Preparación (Arrange) | Acción (Act) | Resultado Esperado (Assert) | Estado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| PU-001 | TarjetaPlan | Debe mostrar el nombre y el precio formateado del plan | Crear un plan mock con precio 35000 | Renderizar la tarjeta | Se ve "Plan de pérdida de peso" y "$35.000" | ✅ Pasa |
| PU-002 | BotonFavorito | Debe cambiar el texto a "En favoritos" al hacer clic | Renderizar el botón | Hacer un clic | El texto contiene "En favoritos" | ✅ Pasa |
| PU-003 | BotonFavorito | Debe volver a "Agregar a favoritos" al hacer clic dos veces | Renderizar el botón | Hacer dos clics | El texto contiene "Agregar a favoritos" | ✅ Pasa |
| PU-004 | Productos (búsqueda) | Debe filtrar los planes según el texto de búsqueda | Renderizar el catálogo con los 4 planes | Escribir "deportiva" en el buscador | Solo se ve "Plan nutrición deportiva" | ✅ Pasa |
| PU-005 | DetallePlan | Debe actualizar el total al aumentar la cantidad de sesiones | Renderizar el detalle del plan de $35.000 | Presionar "+" | El total muestra "$70.000" | ✅ Pasa |
| PU-006 | calcularTotal (carrito) | Debe sumar precio por cantidad de cada plan del carrito | Carrito mock: 2 × $35.000 y 1 × $45.000 | Llamar a `calcularTotal` | El resultado es 115000 | ✅ Pasa |
| PU-007 | DetallePlan (carrito) | Debe enviar el plan y la cantidad al carrito | Renderizar el detalle con una función mock | Presionar "+" y luego "Agregar al carrito" | La función recibe el plan y la cantidad 2 | ✅ Pasa |
| PU-008 | FormularioRegistro | Debe rechazar un correo que no sea gmail, outlook o duocuc | Completar todos los campos válidos con correo "ana@yahoo.com" | Presionar "Registrar" | Aparece el mensaje de dominios permitidos | ✅ Pasa |
| PU-009 | FormularioLogin | Debe dar acceso de administrador con admin / admin y guardar el token | Renderizar el login con `AuthService` simulado | Escribir admin / admin y enviar | Se llama a `AuthService.login`, se guarda el token y la sesión es "admin" | ✅ Pasa |
| PU-010 | FormularioLogin | Debe rechazar una contraseña incorrecta del administrador | `AuthService` simulado responde 401 | Escribir admin / 1234 y enviar | No se inicia sesión, no se guarda token y aparece el mensaje de error | ✅ Pasa |
| PU-011 | App (ruta protegida) | Debe bloquear el Panel de Control si no hay sesión | localStorage vacío | Abrir la ruta /panel | Se muestra "Acceso restringido" | ✅ Pasa |
| PU-012 | App (CRUD — crear, POST) | Debe crear un plan nuevo desde el Panel de Control | Sesión "admin", backend simulado con 4 planes, abrir /panel | Completar el formulario y presionar "Agregar plan" | Se llama a `createProducto` y el catálogo tiene 5 planes | ✅ Pasa |
| PU-013 | App (CRUD — eliminar, DELETE) | Debe eliminar un plan desde el Panel de Control | Sesión "admin", backend simulado con 4 planes, abrir /panel | Presionar "Eliminar" en el primer plan | Se llama a `deleteProducto(1)` y quedan 3 planes | ✅ Pasa |
| PU-014 | App (CRUD — editar, PUT) | Debe editar el precio de un plan desde el Panel de Control | Sesión "admin", backend simulado con 4 planes, abrir /panel | Presionar "Editar", cambiar el precio a 39990 y guardar | Se llama a `updateProducto` y la tabla muestra "$39.990" | ✅ Pasa |
| PU-015 | App (ruta 404) | Debe mostrar la página 404 en una ruta que no existe | Sin preparación especial | Abrir /ruta-que-no-existe | Se muestra "Página no encontrada" | ✅ Pasa |
| PU-016 | App (carrito) | Debe agregar un plan al carrito y mostrar el total | Abrir /producto | Presionar "Agregar al carrito" y luego "Carrito (1)" | Se abre el carrito con el total $35.000 | ✅ Pasa |
| PU-017 | SeccionResenas | Debe mostrar la siguiente reseña al presionar la flecha derecha | Renderizar el carrusel (3 reseñas visibles) | Presionar la flecha derecha | La reseña de Fernanda queda visible y la de Camila se oculta | ✅ Pasa |
| PU-018 | DetallePlan (complemento) | Debe mostrar la proteína en polvo como complemento del plan deportivo | Tomar el plan deportivo de los datos | Renderizar el detalle del plan | Se ve "Proteína en polvo (1 kg)" y "$29.990" | ✅ Pasa |
| PU-019 | DetallePlan (complemento) | Debe enviar el complemento al carrito con cantidad 1 | Renderizar el detalle del plan deportivo con una función mock | Presionar "Agregar complemento" | La función recibe el complemento y la cantidad 1 | ✅ Pasa |
| PU-020 | DetallePlan (complemento) | No debe mostrar complemento en un plan creado desde el Panel de Control | Plan mock sin complemento | Renderizar el detalle del plan | No aparece el botón "Agregar complemento" | ✅ Pasa |
| PU-021 | App (catálogo, GET) | Debe cargar los planes del catálogo desde el backend | Backend simulado con 4 planes | Abrir /productos | Se llama a `getAllProductos` y se ven 4 tarjetas | ✅ Pasa |
| PU-022 | App (manejo de errores) | Debe mostrar un mensaje si el backend no responde | Backend simulado apagado (error de red) | Abrir /productos | Aparece "No se pudieron cargar los planes" y no se muestran tarjetas | ✅ Pasa |
| PU-023 | FormularioLogin (rol USER) | Debe iniciar sesión como paciente cuando el backend responde rol USER | `AuthService` simulado con el usuario cliente | Escribir cliente / cliente y enviar | La sesión es "usuario" (paciente), no "admin", y se guarda el token | ✅ Pasa |
| PU-024 | FormularioRegistro (backend) | Debe registrar al paciente en el backend con rol USER | `AuthService` simulado, formulario con datos válidos | Presionar "Registrar" | Se llama a `AuthService.registro` con el correo y la contraseña, y aparece "Registro exitoso" | ✅ Pasa |
| PU-025 | FormularioRegistro (correo repetido) | Debe avisar si el correo ya está registrado | `AuthService` simulado responde 409 para ana@gmail.com | Presionar "Registrar" | Aparece "Ya existe una cuenta registrada con ese correo" | ✅ Pasa |

## Resultado de la ejecución

```
Test Files  9 passed (9)
     Tests  25 passed (25)
```

Se ejecutaron 25 pruebas unitarias y las 25 pasaron. No se detectaron defectos.
