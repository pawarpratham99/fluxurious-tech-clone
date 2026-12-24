import { lazy, Suspense } from 'react'

const Hero = lazy(() => import('./HeroScene3D'))
const Wave = lazy(() => import('./WaveBackground3D'))

export const HeroScene = () => <Suspense fallback={null}><Hero /></Suspense>
export const WaveScene = () => <Suspense fallback={null}><Wave /></Suspense>