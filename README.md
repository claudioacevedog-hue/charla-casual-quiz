# Charla Casual — Cuestionario

Landing page con un cuestionario de personalidad/habilidades sociales, al estilo
"quiz funnel" (inspirado en el formato de apps como RiseGuide): preguntas cortas,
interstitials de prueba social y un resultado personalizado al final.

Sin backend: todo corre en el navegador. El resultado se arma a partir de las
respuestas con reglas simples (`src/lib/result.ts`), y el botón final abre un
chat de WhatsApp con un mensaje precargado (no hay cobro ni creación de cuenta).

## Comandos

```bash
npm install
npm run dev      # servidor local en localhost:5173
npm run build    # build de producción (también corre el chequeo de tipos)
npm run preview  # previsualizar el build
```

## Personalizar

- **Preguntas del cuestionario**: `src/data/questions.ts` — agrega, quita o
  reordena preguntas (`type: "single"` avanza solo, `type: "multi"` necesita
  botón "Continuar") e interstitials (testimonios).
- **Lógica del resultado**: `src/lib/result.ts` — qué "arquetipo" y plan
  sugerido se arma según las respuestas.
- **Destino del botón final**: `src/config.ts` — número de WhatsApp y mensaje
  precargado.
- **Colores**: variables CSS en `src/index.css` (`--color-primary`,
  `--color-accent`, `--color-bg`).

## Stack

React 19 + Vite + TypeScript + Tailwind CSS v4. Sin backend, sitio 100% estático.
