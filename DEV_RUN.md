Frontend (Angular)

1. Abrir terminal en:
   FinanceJarsWebApp

2. Instalar dependencias (si no están instaladas):

```bash
npm install
```

3. Levantar frontend con proxy hacia el backend:

```bash
npx ng serve --proxy-config proxy.conf.json --open
```

Esto sirve la app en `http://localhost:4200` y enruta `/api/*` a `https://localhost:5001`.

Backend (.NET)

1. Abrir terminal en:
   FinanceJarsApi

2. Restaurar y ejecutar:

```bash
dotnet restore
dotnet run --project FinanceJarsApi.csproj
```

Por defecto el backend escucha en `https://localhost:5001` (ver `launchSettings.json`).

Notas

- `dev-config.json` contiene las rutas de endpoints para el desarrollo.
- Para pruebas rápidas, usar `devuser/devpass` como usuario simulado si se requiere autenticación.
- Si el backend usa certificado HTTPS auto-firmado, acepta el certificado en el navegador o configura `proxy.conf.json` con `secure: false` (ya está así).
