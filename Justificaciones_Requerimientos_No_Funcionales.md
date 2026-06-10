# Justificaciónes de Requerimientos No Funcionales

**Interfaz Intuitiva**
Para lograr una interfaz fácil de comprender, diseñamos la búsqueda de turnos como un asistente paso a paso. En lugar de presentar un formulario extenso desde el inicio, guiamos al usuario progresivamente para que seleccione la sede, la especialidad y las fechas. Además, implementamos un esquema de navegación centralizado (`AppShell`) que se mantiene constante en toda la aplicación, evitando que el usuario se desoriente al cambiar de pantalla.

**Aprendizaje Rápido**
Nos apoyamos en patrones de diseño con los que la mayoría de los usuarios ya está familiarizada, tomados principalmente del e-commerce. Un claro ejemplo es el concepto de "Carrito", que adaptamos para la preselección de turnos. También utilizamos recursos visuales, como etiquetas ("chips") y diversos íconos representativos para mostrar los filtros aplicados, lo que agiliza la comprensión de la pantalla sin necesidad de leer textos largos.

**Feedback Visual y Notificaciones**
Para lograr una interfaz que mantenga al usuario informado sobre el estado del sistema constantemente, integramos notificaciones emergentes (componentes tipo "toast") que confirman inmediatamente si una acción fue exitosa o advierten si hubo un error. Asimismo, durante las peticiones al backend, incorporamos textos de carga explícitos ("Cargando...", "Buscando turnos...") y deshabilitamos los botones interactivos para evitar clics dobles y darle seguridad al usuario de que la solicitud se está procesando.

**Diseño Responsivo**
Aseguramos que la aplicación sea completamente funcional en distintos dispositivos. Mediante el uso extensivo de *media queries* en nuestras hojas de estilo, logramos que los contenedores, las grillas y componentes clave (como las tarjetas de los médicos y los turnos) se ajusten y reacomoden de forma dinámica para visualizarse correctamente tanto en pantallas de escritorio como en tablets y celulares.

**Accesibilidad**
Para cumplir con buenas prácticas de accesibilidad, incorporamos atributos ARIA en elementos clave del HTML, como `aria-label` en controles de paginación y `aria-live` en nuestras notificaciones, facilitando así la navegación mediante lectores de pantalla. También tuvimos el cuidado de diseñar botones y tarjetas con áreas táctiles amplias y buen contraste de colores, garantizando una interacción cómoda y precisa desde pantallas móviles.

**Consistencia en la UI**
Para lograr una interfaz cohesionada y profesional, desarrollamos nuestra propia pequeña librería de componentes base (`Button`, `Card`, `Modal`, `Select`). Al reutilizar estrictamente estos mismos elementos a lo largo de todo el proyecto, garantizamos que la paleta de colores, las tipografías, los sombreados y las proporciones se mantengan siempre homogéneos, lo que reduce la fricción y mejora la experiencia general del usuario.
