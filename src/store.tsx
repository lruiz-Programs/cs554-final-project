import type { Vector3Tuple } from 'three'
import * as THREE from 'three'

export type StarData = {
  random: number
  starColor: THREE.Color
  position: Vector3Tuple
  rotation: Vector3Tuple
  scale?: number | Vector3Tuple
}

const randomVector = (r: number): Vector3Tuple => [r / 2 - Math.random() * r, r / 2 - Math.random() * r, r / 2 - Math.random() * r]

const randomEuler = (): Vector3Tuple => [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]

export const data: StarData[] = Array.from({ length: 1000 }, () => ({random: Math.random(), starColor: new THREE.Color( Math.random()*2, Math.random()*2, Math.random()*2 ), position: randomVector(100), rotation: randomEuler()}))