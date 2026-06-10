[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/mHaMUGDl)

# 2026 1C - TP FRONTEND - Grupo 14

# Integrantes

* Guadalupe Sofía Hryb Alvarez
* Jeronimo Fermepin Galdo
* Javier Vernengo Maffei
* Agustin Ivan Scali
* Gian Marco Chianetta Ahumada

 [Enunciado del TP](https://docs.google.com/document/d/1U5EYxgEFmlcIr6KldAwtHsrHBdGdVMfGUFunTRVTvwI/edit?usp=sharing)
  
# Aclaraciones

## IDE utilizado

Entre IntelliJ y Visual Studio Code nos terminamos decantando por VSCode debido a extensiones que nos serían más útiles como Liveshare.

## Arquitectura

El frontend sigue una arquitectura de **componentes por capas** con separación de responsabilidades:

- **Pages** — pantallas completas (`LoginPage`, `RegisterPage`, `LandingPage`). Manejan estado y lógica propia.
- **Components** — piezas reutilizables sin lógica de negocio (`Button`, `Input`, `Card`, `Icon`). Se usan en múltiples páginas.
- **Hooks** — lógica reutilizable extraída de los componentes (`useMisTurnos`, `usePacienteDetalle`, etc.). Separan la lógica del JSX.
- **Layouts** — estructuras base compartidas entre páginas (`AppShell`, `Sidebar`, `Topbar`).
- **Mocks** — datos falsos que simulan el backend hasta la integración en la Entrega 4.
- **Styles** — CSS separado por componente/página, con tokens de diseño globales en `tokens.css`.

El patrón general es **container/presentational**: los componentes solo muestran, los hooks manejan la lógica, y las páginas los conectan.

# Dependencias

A continuación se listan las principales dependencias utilizadas en el trabajo:
* **react** y **react-dom**: **react** es la librería mientras que **react-dom** la conecta con el navegador y renderiza todo en el HTML.
* **react-router-dom**: maneja la navegación entre páginas sin recargar el browser. Lo usamos con los componentes <Route>, <Link> y con el Hook useNavigate.
* **react-scripts**: viene con Create React App. Se encarga del servidor de desarrollo (npm start), el compilador de JSX y el bundler.
* **axios**: cliente HTTP para llamar a APIs. Lo usamos para integrar el backend en la gestión de turnos, reemplazando fetch con mejor manejo de errores y soporte para interceptores (útil para agregar el token de auth automáticamente).
* **lucide-react**: librería de íconos SVG.

# Documentación Adicional

Para mantener el README principal enfocado en la descripción general del trabajo, se documentaron en archivos separados algunas decisiones clave del desarrollo:

* `design-choices.md` → se detallaron las decisiones de diseño sobre maquetado y explicación de cómo se gestionaron los requisitos.
* `git-flow.md` → se describió el flujo de trabajo con Git, convenciones de commits y estrategia de versionado utilizada durante el desarrollo
* `Justificaciones_Requerimientos_No_Funcionales.md` → se profundizaron los requisitos no funcionales trabajados
