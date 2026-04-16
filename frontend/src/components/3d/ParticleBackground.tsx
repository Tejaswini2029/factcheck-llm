// Simplified version - No 3D dependencies needed
interface ParticleBackgroundProps {
  theme: "dark" | "light";
}

export function ParticleBackground({ theme }: ParticleBackgroundProps) {
  return (
    <div 
      className="fixed inset-0 -z-10"
      style={{
        background: theme === 'dark' 
          ? 'radial-gradient(circle at 20% 50%, #0a0a2a, #000000)'
          : 'radial-gradient(circle at 20% 50%, #e0e0ff, #f0f0f0)'
      }}
    />
  );
}