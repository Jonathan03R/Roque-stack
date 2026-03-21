# Roque Stack

CLI en español para crear backends Node.js con personalidad, estructura limpia y módulos listos para trabajar.

## La idea

Roque Stack es un generador pensado para levantar proyectos backend sin empezar desde cero cada vez. La idea es que escribas un comando y obtengas una base ordenada, con responsabilidades separadas y una forma consistente de crear features.

## Lo que cocina

- Proyecto base con `app.ts`, `server.ts`, `routes/index.ts`, `config/env.ts` y carpeta `modules/`.
- Puerto inicial `0312` como sello personal.
- Flujo interactivo en consola para pedir nombre, ruta y confirmación de dependencias.
- Módulos con estructura:

```text
src/modules/usuario/
├── controller/
│   └── usuario.controller.ts
├── schemas/
│   └── usuario.schema.ts
├── services/
│   └── usuario.service.ts
└── usuario.route.ts
```

- Registro automático del módulo dentro de `src/routes/index.ts`.
- Archivos con comentarios base y firma de generación.

## Arranque del taller

```bash
npm install
npx tsc
npm link
```

Después de eso puedes usar el comando `roque` desde tu terminal.

## Comandos de combate

### Crear un proyecto

Modo interactivo:

```bash
roque create
```

Modo directo:

```bash
roque create mi-api --path C:\proyectos
```

### Crear un módulo

Desde dentro del proyecto:

```bash
roque module usuario --path .
```

Modo interactivo:

```bash
roque module
```

## Ruta sugerida

```bash
roque create
cd mi-api
npm install
roque module auth --path .
roque module usuarios --path .
```

## Hierro del taller

- TypeScript
- Commander
- Node.js
- Express en el proyecto generado

## ADN del proyecto

Roque Stack no busca generar una base genérica y fría. Busca dejar una base con carácter, legible y rápida de extender cuando empiezas un backend nuevo.

## Firma del autor

- Jonathan Roque Gonzales
- Correo: `jonathanjesusroquegonzales@gmail.com`
- Teléfono: `+51 980698583`
- GitHub: [github.com/Jonathan03R](https://github.com/Jonathan03R)
- LinkedIn: [linkedin.com/in/jonathan-jesus-roque-gonzales-b5bb85277](https://linkedin.com/in/jonathan-jesus-roque-gonzales-b5bb85277)
- Instagram: [instagram.com/jonathan_roque.dev](https://instagram.com/jonathan_roque.dev)
- TikTok: [tiktok.com/@jonathanrq3](https://tiktok.com/@jonathanrq3)
