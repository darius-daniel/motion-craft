# motion-craft

A TypeScript-first animation library for React, built around reusable, composable
animation primitives.

The project is a Vite + React + TypeScript workspace that is both a playground
(`src/App.tsx`) and the source of the library itself (exported from `src/index.ts`).

## Tech Stack

- **React 19** + **React DOM**
- **TypeScript** (~5.9), `strict`-style configs split into app/node configs
- **Vite** (via `rolldown-vite`) for dev/build and as the library bundler
- **Vitest** + **@testing-library/react** + **jsdom** for tests
- **ESLint** (flat config) + **Prettier**

## Getting Started

```bash
npm install
npm run dev        # start the Vite dev server
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run Vitest in watch mode |
| `npm run test:run` | Run Vitest once |
| `npm run test:ui` | Run Vitest with the UI |

## Project Structure

```
src/
├── components/          # Animation primitives
│   ├── FadeIn/          # FadeIn.tsx, FadeIn.test.tsx, index.ts
│   ├── SlideIn/         # SlideIn.tsx, SlideIn.test.tsx, index.ts
│   ├── ScaleIn/         # ScaleIn.tsx, ScaleIn.test.tsx, index.ts
│   ├── ParallaxScroll/  # ParallaxScroll.tsx, ParallaxScroll.test.tsx, index.ts
│   └── index.ts         # Public component barrel
├── hooks/
│   └── useAnimation.ts  # Core animation hook (Web Animations API)
├── lib/
│   ├── types/common.ts  # BaseAnimationProps, AnimationState, EASING_PRESETS
│   └── utils/
│       ├── animation.ts # prefersReducedMotion, generateTransition, ...
│       └── refs.ts      # mergeRefs
├── test/setup.ts        # Vitest setup
├── assets/images/       # Demo images
├── App.tsx              # Demo playground
├── main.tsx             # App entry
└── index.ts             # Library entry point
```

## Library Entry (`src/index.ts`)

The public API re-exports the components barrel, animation utilities, ref
utilities, and shared types:

```ts
export * from './components';
export * from './lib/utils/animation';
export * from './lib/utils/refs';
export * from './lib/types/common';
```

## Components

### `FadeIn`

Animates opacity from a `from` value to a `to` value using a CSS transition.
Respects `prefers-reduced-motion` by default and forwards its ref.

```tsx
<FadeIn duration={500} delay={200} from={0} to={1} timingFunction="ease-out">
  <div>Hello World</div>
</FadeIn>
```

Props: `from` (default `0`), `to` (default `1`), plus all `BaseAnimationProps`.

### `SlideIn`

Slides an element into view from a direction using the Web Animations API.
Supports an optional fade while sliding and ref forwarding.

```tsx
<SlideIn slideDirection="fromRight" fade distance={50}>
  <div>Animated Content</div>
</SlideIn>
```

Props: `slideDirection` (`'fromTop' | 'fromRight' | 'fromBottom' | 'fromLeft'`,
default `'fromTop'`), `fade` (default `false`), `distance` (px, default `30`),
plus all `BaseAnimationProps`.

### `ScaleIn`

Animates an element's scale between two values, with a configurable transform
origin and optional fade.

```tsx
<ScaleIn scaleFrom={0} scaleTo={1} transformOrigin="center" fade>
  <div>Pop in effect</div>
</ScaleIn>
```

Props: `scaleFrom` (default `0.9`), `scaleTo` (default `1`),
`transformOrigin` (default `'center'`), `fade` (default `false`), plus all
`BaseAnimationProps`.

### `ParallaxScroll`

Scaffolded `BaseAnimationProps`-based component (currently renders its child
element while forwarding `ref` and remaining props).

> Note: the components barrel currently exports `FadeIn` and `SlideIn`; `ScaleIn`
> and `ParallaxScroll` are imported directly where used.

## Shared Props — `BaseAnimationProps`

All animation components extend this base interface:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `React.ElementType` | `'div'` | Element/component to render |
| `children` | `React.ReactNode` | — | Content to animate |
| `duration` | `number` | `500` | Duration in ms |
| `delay` | `number` | `0` | Delay before start in ms |
| `timingFunction` | `CSSTimingFunction` | — | CSS timing function |
| `onAnimationComplete` | `() => void` | — | Fired when animation completes |
| `respectMotionPreference` | `boolean` | `true` | Honor reduced-motion preference |
| `styles` | `React.CSSProperties` | — | Extra CSS styles |
| `ref` | `React.RefObject<HTMLElement \| null>` | — | Ref to the animated element |

## Hooks — `useAnimation`

`src/hooks/useAnimation.ts` is the shared engine behind the components. It wraps
the Web Animations API and returns an `AnimationController`:

```ts
{
  animationState,   // 'idle' | 'animating' | 'complete'
  setAnimationState,
  elementRef,       // ref for the animated element
  shouldAnimate,
  pauseAnimation,
  resumeAnimation,
  cancelAnimation,
}
```

It handles delays, reduced-motion short-circuiting, timers, and cleanup.

## Utilities

- **`lib/utils/animation.ts`**
  - `prefersReducedMotion()` — reads the `prefers-reduced-motion` media query
  - `generateTransition(properties, duration, easing, delay?)` — builds a CSS `transition` string
  - `scheduleAnimationComplete(...)` — schedules completion state + callback
  - `shouldSkipAnimation(respectMotionPreference, prefersReducedMotion)` — skip decision
- **`lib/utils/refs.ts`**
  - `mergeRefs(...refs)` — combines multiple React refs into one callback ref

## Types & Constants — `lib/types/common.ts`

- `AnimationState` — `'idle' | 'animating' | 'complete'`
- `CSSTimingFunction` — `'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear' | 'step-start' | 'step-end'`
- `BaseAnimationProps` — shared component props (see above)
- `EASING_PRESETS` — preset timing functions (`ease`, `easeIn`, `easeOut`, `easeInOut`, `linear`, `spring`, `bounce`)

```tsx
import { EASING_PRESETS } from 'motion-craft';

<FadeIn timingFunction={EASING_PRESETS.spring}>Content</FadeIn>;
```

## Testing

Tests live next to their components (`*.test.tsx`) and run under jsdom with the
setup in `src/test/setup.ts`.

```bash
npm run test:run
```

## License

MIT
