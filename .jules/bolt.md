## 2025-03-10 - [Unstable props trigger Canvas animation restarts]
**Learning:** In this codebase, the `WavyBackground` component's `useEffect` hook depends on its `colors` prop. Passing a new array literal on every render of the parent (`ReputeHero`) caused the entire animation loop to cancel and restart, and the noise generator to re-seed, leading to visual stutters and unnecessary CPU overhead during theme changes or parent re-renders.
**Action:** Always move static configuration arrays (like `WAVE_COLORS`) outside of component definitions or wrap them in `useMemo` to maintain stable references and avoid expensive effect re-runs.

## 2025-03-12 - [Canvas drawing efficiency and GPU acceleration]
**Learning:** Heavy canvas animations like `WavyBackground` can be optimized by reducing the frequency of expensive operations (like noise calculations) and offloading effects to the GPU. Increasing the drawing step size (e.g., from 10 to 20) significantly reduces CPU load with negligible visual impact when combined with blur. Furthermore, CSS filters (`filter: blur()`) are generally more performant than canvas 2D context filters (`ctx.filter`) as they can be GPU-accelerated and handled by the compositor.
**Action:** Prefer CSS filters over canvas context filters for blur effects. Increase step sizes in iterative drawing loops where visual fidelity is maintained by effects like blur.
