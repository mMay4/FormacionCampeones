== Ascenso Max - Frontend Web ==
Ascenso Max es una plataforma web centralizada diseñada para la empresa Max - Inversiones, Formación de Campeones. Su objetivo principal es resolver la dispersión de la presencia digital de la empresa, unificando en un solo entorno el contenido multimedia (videos y blog), la gestión de usuarios y los accesos a servicios externos (transmisiones, venta de tickets y comunidad).

El presente repositorio corresponde exclusivamente a la capa de Frontend (la interfaz de usuario y la lógica del lado del cliente). No incluye backend propio ni base de datos; la autenticación y la protección de contenido se simulan o se delegan a servicios externos (como Firebase Auth y Bunny Stream) mediante integraciones del lado del cliente.

== Ejecutar ==
npm install
npm start
Abrir en el navegador:

http://localhost:4200

== Funciones incluidas ==
Navegador centrado y adaptable a celulares.
Inicio, Contenido, Eventos y Comunidad.
Registro e inicio de sesión.
Perfil de usuario y persistencia del plan al cerrar y volver a iniciar sesión.
Contenido guardado en Mi Cuenta.
Guardado de videos, transmisiones y artículos.
Videos y transmisiones con vista principal, controles y recomendaciones.
Contenido exclusivo con acceso mediante membresía Campeón en Ascenso.
Pago por tarjeta o QR con confirmación de compra en la interfaz.
Desbloqueo automático del contenido exclusivo después de activar la membresía.
Blog con artículos completos.
Compra de entradas con confirmación.
Comunidad privada para miembros.
Enlaces externos a Instagram, Facebook, YouTube, TikTok y WhatsApp.
Diseño responsive para escritorio, tablet y celular.

== Nota de implementación ==
El proyecto es frontend. Los estados de sesión, membresía, guardados y pagos se conservan localmente en el navegador mediante localStorage, por lo que no requiere backend para la presentación.