# Configuración de Google Maps

1. Abre [Google Cloud Console](https://console.cloud.google.com/).
2. Crea o selecciona un proyecto propio y configura la facturación que Google Maps Platform solicite.
3. En **APIs y servicios → Biblioteca**, habilita **Maps JavaScript API**.
4. En **APIs y servicios → Credenciales**, crea una clave de API.
5. Restringe la clave a los sitios web que utilizarás y limita su uso a Maps JavaScript API.
6. Sustituye `REEMPLAZA_CON_TU_GOOGLE_MAPS_API_KEY` en `src/environments/environment.ts`.
7. Abre **Mapa de recetas**. Cuando la clave sea válida, se mostrarán tres marcadores de ejemplo.

La clave del navegador debe tener restricciones de dominio y API. No uses una clave privada ni una clave copiada de un proyecto ajeno.
