import { Vector3 } from 'three'
import { playerPose } from '../state/game'

export const flowerSway = {
  uTime: { value: 0 },
  uVehicle: { value: new Vector3() },
  uSpeed: { value: 0 },
}

export function tickFlowerSway(time: number) {
  flowerSway.uTime.value = time
  flowerSway.uVehicle.value.set(playerPose.x, playerPose.y, playerPose.z)
  flowerSway.uSpeed.value = playerPose.speed
}
