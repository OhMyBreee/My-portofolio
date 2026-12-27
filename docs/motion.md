# Motion

Read this before adding or changing an animation.

- Components live in `src/components/motion/`, written in-repo on the `motion` package (import from `motion/react`). The patterns come from Magic UI, Aceternity UI, Motion Primitives, React Bits and Animate UI. Do not add those libraries.
- Content reveals go through `useReveal`, not `whileInView`. It also shows content that was scrolled past before hydration or that receives keyboard focus. Purely decorative parts (`HeadingBar`, `TimelineDot`) may use `whileInView`.
- `MotionProvider` sets `reducedMotion="user"` for the whole site. CSS loops in `globals.css` run only under `prefers-reduced-motion: no-preference`.
- `useReducedMotion()` is unknown on the server. Use it to change animation values, never to render different elements, or hydration breaks.
- `spotlight-card` on a `relative` element gives it the pointer glow, driven by the single `SpotlightTracker` in the layout.
- Rules in `globals.css` outside a layer beat Tailwind utilities. `.spotlight-card` sets its own `transition`, which must include `translate` for `hover:-translate-y-1` to ease.
- Decorative layers with a negative `z-index` need `isolate` on their section, or the body background hides them.
- Keep motion short and subtle, and text readable over it.
