# Formación de Campeones

Frontend Angular basado en el diseño de Figma de Max Inversiones - Formación de Campeones.

## Ejecutar

```bash
npm install
npm start
```

Abrir en el navegador:

```text
http://localhost:4200
```

## Funciones incluidas

- Navegador centrado y adaptable a celulares.
- Inicio, Contenido, Eventos y Comunidad.
- Registro e inicio de sesión.
- Perfil de usuario y persistencia del plan al cerrar y volver a iniciar sesión.
- Contenido guardado en Mi Cuenta.
- Guardado de videos, transmisiones y artículos.
- Videos y transmisiones con vista principal, controles y recomendaciones.
- Contenido exclusivo con acceso mediante membresía Campeón en Ascenso.
- Pago por tarjeta o QR con confirmación de compra en la interfaz.
- Desbloqueo automático del contenido exclusivo después de activar la membresía.
- Blog con artículos completos.
- Compra de entradas con confirmación.
- Comunidad privada para miembros.
- Enlaces externos a Instagram, Facebook, YouTube, TikTok y WhatsApp.
- Diseño responsive para escritorio, tablet y celular.

## Imágenes

Las imágenes están centralizadas en:

`src/app/shared/assets.ts`

Reemplaza cada URL por la imagen que quieras utilizar.

## Nota de implementación

El proyecto es frontend. Los estados de sesión, membresía, guardados y pagos se conservan localmente en el navegador mediante `localStorage`, por lo que no requiere backend para la presentación.
