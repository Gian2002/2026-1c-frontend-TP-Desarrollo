# GIT Flow

  Para el desarrollo del trabajo se adoptó una estrategia de trabajo basada en **ramas**, con el objetivo de mantener el código organizado, facilitar la colaboración y evitar conflictos.

# Idea general

  Nuestra idea principal era agregar una rama llamada `entrega#` (siendo # el número de instancia de entrega) que sería de la que se haría el **Pull Request** a la rama `main` a la hora de evaluar dichas instancias de entrega.
La idea inicial luego de eso era crear ramas específicas donde se trabaja por funcionalidad, para no pisarnos entre nosotros (por ejemplo, una rama exclusiva para las pantallas orientadas a las LandingPages y otra orientadas a la 
funcionalidad como la de `diseño-responsive-y-accesibilidad`) y luego mergearlas a `entrega#`, resolviendo los conflictos que surjan en el proceso y haciendo cambios necesarios en el caso de que se formen errores inesperados.

# Entrega 3

Empezamos creando una rama de `componentes-generales` donde se definieron muchos componentes que fuimos reutilizando a lo largo del trabajo. Luego se trabajaron en ramas como `LandingPage`, `loginPage` y `home-medico` donde se maquetaron
las pantallas correspondientes y se mockearon distintos datos para poder probar la funcionalidad de las pantallas. También se trabajó con ramas como `modificarTurnos+notificaciones` que aparte del maquetado de pantallas también se 
focalizó en la conexión con el Backend.
