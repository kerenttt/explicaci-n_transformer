# Presentacion sobre Aida Quilcue

Proyecto en Next.js para una presentacion editorial de una sola pagina, construida con Apache ECharts y una estetica documental inspirada en el lenguaje visual del CNMH: tonos neutros, texturas sobrias y focos de color para la informacion de mayor peso politico.

## Enfoque

La pagina analiza tres ejes:

- la trayectoria de Quilcue desde el movimiento indigena hacia el Congreso;
- su relacion organica con los movimientos sociales;
- la coyuntura de 2025-2026, distinguiendo entre su eleccion como vicepresidenta del Senado y su anuncio como formula vicepresidencial nacional.

## Stack

- Next.js 16 con App Router y TypeScript
- Tailwind CSS v4 para utilidades base
- Apache ECharts mediante `echarts` y `echarts-for-react`

## Ejecutar

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Build

```bash
npm run build
```

## Notas de contenido

- La visualizacion usa indices interpretativos para comparar centralidad, visibilidad y capacidad de coalicion. No reemplazan datos electorales oficiales.
- La lectura de coyuntura evita confundir la vicepresidencia del Senado con la Vicepresidencia de la Republica: la presentacion trabaja precisamente la relacion entre ambas escalas en 2026.
