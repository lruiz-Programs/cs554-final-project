import { useState } from 'react'
import { Canvas, useFrame, type ThreeElements } from '@react-three/fiber'
import { Stats, OrbitControls, Bvh} from '@react-three/drei'
import {Stars} from './rendering.tsx'

import {Bloom, EffectComposer} from '@react-three/postprocessing'
import { KernelSize, Resolution } from 'postprocessing'

import { useControls } from 'leva'

import './App.css'
import { data } from './store'

import { Perf } from 'r3f-perf'

function App() { 
  const [count, setCount] = useState(0); 
  const [enabledBloom, setEnabledBloom] = useState(true);
  const { range } = useControls({ range: { value: 100, min: 0, max: 300, step: 10 } });
  return (
    <> 
      <button
        type="button"
        className="counter"
        onClick={() => setCount((count) => count + 1)}
      >
        Count is {count}
      </button>
      <button
        type="button"
        className="counter"
        onClick={() => setEnabledBloom(!enabledBloom)}
      >
        Bloom is {enabledBloom ? "enabled" : "disabled"}
      </button>

      <div className="ticks"></div>
      <section id="spacer"></section>
      <Canvas gl={{ antialias: false }} > 
         <EffectComposer>
          {enabledBloom ?
          <Bloom
            intensity={0.4} // The bloom intensity. // 5.0
            kernelSize={KernelSize.SMALL} // blur kernel size
            luminanceThreshold={0.9} // luminance threshold. Raise this value to mask out darker elements in the scene.
            luminanceSmoothing={0.025} // smoothness of the luminance threshold. Range is [0, 1]
            mipmapBlur={true} // Enables or disables mipmap blur.
            resolutionX={Resolution.AUTO_SIZE} // The horizontal resolution.
            resolutionY={Resolution.AUTO_SIZE} // The vertical resolution.
          />
          : ""
          }
        </EffectComposer>

        <Bvh firstHitOnly>
          <Stars data={data} range={data.length} />
        </Bvh>
        
        <OrbitControls />
        <axesHelper args={[5]} />
        <Perf />
      </Canvas>,
    </>
  )
}

export default App
