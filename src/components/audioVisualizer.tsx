import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Icosahedron, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

interface VisualizerProps {
  analyser: AnalyserNode | null;
}

const VisualizerMesh = ({ analyser }: VisualizerProps) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const dataArray = useMemo(() => new Uint8Array(analyser?.frequencyBinCount || 0), [analyser]);

  useFrame(() => {
    if (!analyser || !meshRef.current) return;

    analyser.getByteFrequencyData(dataArray);
    const average = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
    const normAverage = average / 255;

    // Pulse based on volume
    const scale = 1 + normAverage * 1.2;
    meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);

    // Deform geometry
    const positions = meshRef.current.geometry.attributes.position;
    const vector = new THREE.Vector3();

    for (let i = 0; i < positions.count; i++) {
      vector.fromBufferAttribute(positions, i);
      vector.normalize();
      const audioIndex = i % dataArray.length;
      const amplitude = dataArray[audioIndex] / 255;
      vector.multiplyScalar(1 + amplitude * 0.4);
      positions.setXYZ(i, vector.x, vector.y, vector.z);
    }
    positions.needsUpdate = true;
    meshRef.current.rotation.y += 0.005;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <Icosahedron ref={meshRef} args={[1, 15]}>
        <meshStandardMaterial 
          wireframe 
          color="#00f2ff" 
          emissive="#004444" 
          emissiveIntensity={2}
        />
      </Icosahedron>
    </Float>
  );
};

// Main Exported Component
export default function AudioVisualizer() {
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);

    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
    const newAnalyser = ctx.createAnalyser();
    newAnalyser.fftSize = 256;
    setAnalyser(newAnalyser);

    const arrayBuffer = await file.arrayBuffer();
    const audioBuffer = await ctx.decodeAudioData(arrayBuffer);

    if (sourceRef.current) sourceRef.current.stop();
    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(newAnalyser);
    newAnalyser.connect(ctx.destination);
    source.start(0);
    sourceRef.current = source;
  };

  return (
    /* FIX: 'h-full w-full' ensures it takes up the exact space of the parent. 
       Removed 'min-h-[300px]' to prevent it from overflowing fixed-height parents.
    */
    <div className="relative w-full h-full bg-slate-950 overflow-hidden">
      
      {/* UI Overlay */}
      <div className="absolute top-4 left-4 z-20 w-64">
        <div className="bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-2xl">
          <input 
            type="file" 
            accept="audio/*" 
            onChange={handleFileUpload}
            className="block w-full text-xs text-slate-400
              file:mr-3 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-xs file:font-semibold
              file:bg-amber-500 file:text-black
              hover:file:bg-amber-600
              cursor:pointer"
          />
          {fileName && (
            <p className="text-amber-500 text-[10px] mt-2 truncate font-mono uppercase tracking-widest">
              Now Playing: {fileName}
            </p>
          )}
        </div>
      </div>
      <div className="absolute inset-0 w-full h-full">
        <Canvas 
            camera={{ position: [0, 0, 3] }}
            // gl={{ antialias: true }}
            dpr={[1, 2]} // Better resolution on high-DPI screens
        >
            <color attach="background" args={['#141414']} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={2} color="#ba974d" />
            <VisualizerMesh analyser={analyser} />
        </Canvas>
        </div>
    </div>
  );
}