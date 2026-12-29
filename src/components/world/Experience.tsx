import { Physics } from '@react-three/rapier'
import type { Quality } from '../../lib/quality'
import { Bounds, Ground } from './Ground'
import { Landscape } from './Landscape'
import { Lights } from './Lights'
import { PlayfulObjects } from './PlayfulObjects'
import { SkyDome } from './SkyDome'
import { ExperiencePath } from './ExperiencePath'
import { Stands } from './Stands'
import { Landmark } from './Landmark'
import { Car } from './Car'
import { FollowCamera } from './FollowCamera'
import { WheelDust } from './WheelDust'

export function Experience({ quality }: { quality: Quality }) {
  return (
    <>
      <SkyDome />
      <Lights quality={quality} />
      <FollowCamera />
      <Physics gravity={[0, -9.81, 0]} timeStep={1 / 60} interpolate>
        <Ground />
        <Bounds />
        <Landscape quality={quality} />
        <ExperiencePath />
        <Stands />
        <Landmark />
        <PlayfulObjects quality={quality} />
        <Car />
      </Physics>
      <WheelDust quality={quality} />
    </>
  )
}
