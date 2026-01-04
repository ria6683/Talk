import React, { useState, useEffect, useRef } from 'react';

export default function QuasiparticleVisualization() {
  const [particles, setParticles] = useState([]);
  const [quasiparticle, setQuasiparticle] = useState({ x: 50, y: 50, phase: 0 });
  const [particleCount, setParticleCount] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const animationRef = useRef(null);
  const timeRef = useRef(0);

  // Generate background lattice particles
  useEffect(() => {
    const lattice = [];
    for (let i = 0; i < 12; i++) {
      for (let j = 0; j < 8; j++) {
        lattice.push({
          id: `${i}-${j}`,
          baseX: 8 + i * 7.5,
          baseY: 12 + j * 10,
          offsetX: 0,
          offsetY: 0,
          excited: false,
        });
      }
    }
    setParticles(lattice);
  }, []);

  // Animation loop
  useEffect(() => {
    const animate = () => {
      timeRef.current += 0.02;
      const t = timeRef.current;

      // Quasiparticle moves through the lattice
      const qx = 50 + Math.sin(t * 0.5) * 30;
      const qy = 50 + Math.cos(t * 0.3) * 25;
      
      setQuasiparticle({ x: qx, y: qy, phase: t });

      // Count particles currently "in" the quasiparticle (fluctuating)
      const fluctuation = Math.sin(t * 2) * 2 + Math.sin(t * 3.7) * 1.5 + Math.sin(t * 5.3) * 1;
      const baseCount = 5;
      setParticleCount(Math.max(2, Math.round(baseCount + fluctuation)));

      // Update lattice particles - they respond to quasiparticle
      setParticles(prev => prev.map(p => {
        const dx = p.baseX - qx;
        const dy = p.baseY - qy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist / 20);
        
        // Particles near quasiparticle get displaced and excited
        const displacement = influence * 2;
        const angle = Math.atan2(dy, dx);
        
        return {
          ...p,
          offsetX: Math.cos(angle) * displacement + Math.sin(t * 3 + p.baseX) * influence * 0.5,
          offsetY: Math.sin(angle) * displacement + Math.cos(t * 2.5 + p.baseY) * influence * 0.5,
          excited: dist < 15,
          excitation: influence,
        };
      }));

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a12 0%, #1a1a2e 50%, #0f0f1a 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '"JetBrains Mono", "Fira Code", monospace',
      padding: '20px',
      overflow: 'hidden',
    }}>
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500&family=Space+Grotesk:wght@300;400;700&display=swap" rel="stylesheet" />
      
      {/* Title */}
      <h1 style={{
        fontFamily: '"Space Grotesk", sans-serif',
        fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
        fontWeight: 300,
        color: '#e8e8ff',
        marginBottom: '8px',
        letterSpacing: '0.1em',
        textAlign: 'center',
      }}>
        QUASIPARTICLE
      </h1>
      
      <p style={{
        color: '#7878aa',
        fontSize: 'clamp(0.7rem, 2vw, 0.9rem)',
        marginBottom: '30px',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
      }}>
        A Real Excitation with Uncertain Number
      </p>

      {/* Main visualization container */}
      <div 
        style={{
          position: 'relative',
          width: 'min(600px, 90vw)',
          height: 'min(400px, 60vw)',
          borderRadius: '12px',
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at center, #151528 0%, #0a0a15 100%)',
          border: '1px solid rgba(120, 120, 200, 0.2)',
          boxShadow: '0 0 60px rgba(100, 100, 255, 0.1), inset 0 0 100px rgba(50, 50, 100, 0.1)',
        }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            {/* Quasiparticle glow gradient */}
            <radialGradient id="quasiGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff6b9d" stopOpacity="0.8" />
              <stop offset="30%" stopColor="#c44dff" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#4d79ff" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#4d79ff" stopOpacity="0" />
            </radialGradient>
            
            {/* Particle gradient */}
            <radialGradient id="particleGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#88ccff" stopOpacity="1" />
              <stop offset="100%" stopColor="#4488cc" stopOpacity="0.3" />
            </radialGradient>
            
            {/* Excited particle gradient */}
            <radialGradient id="excitedGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffaa66" stopOpacity="1" />
              <stop offset="50%" stopColor="#ff6644" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ff4488" stopOpacity="0.2" />
            </radialGradient>

            {/* Grid pattern */}
            <pattern id="grid" width="7.5" height="10" patternUnits="userSpaceOnUse">
              <circle cx="3.75" cy="5" r="0.15" fill="rgba(100, 100, 180, 0.3)" />
            </pattern>
            
            {/* Blur filter for glow */}
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            
            <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background grid suggestion */}
          <rect width="100" height="100" fill="url(#grid)" opacity="0.5" />

          {/* Lattice particles */}
          {particles.map(p => (
            <g key={p.id}>
              {/* Connection lines to nearby lattice points when excited */}
              {p.excited && (
                <circle
                  cx={p.baseX + p.offsetX}
                  cy={p.baseY + p.offsetY}
                  r={1 + p.excitation * 2}
                  fill="none"
                  stroke="rgba(255, 150, 100, 0.3)"
                  strokeWidth="0.1"
                  style={{
                    animation: 'pulse 0.5s ease-in-out infinite',
                  }}
                />
              )}
              <circle
                cx={p.baseX + p.offsetX}
                cy={p.baseY + p.offsetY}
                r={p.excited ? 0.8 + p.excitation * 0.5 : 0.5}
                fill={p.excited ? 'url(#excitedGlow)' : 'url(#particleGlow)'}
                filter={p.excited ? 'url(#glow)' : 'none'}
                style={{
                  transition: 'all 0.15s ease-out',
                }}
              />
            </g>
          ))}

          {/* Quasiparticle - the collective excitation */}
          <g filter="url(#softGlow)">
            {/* Outer influence ring */}
            <circle
              cx={quasiparticle.x}
              cy={quasiparticle.y}
              r={12 + Math.sin(quasiparticle.phase * 2) * 2}
              fill="none"
              stroke="rgba(200, 100, 255, 0.15)"
              strokeWidth="0.3"
              strokeDasharray="2 1"
            />
            
            {/* Main quasiparticle body - shows it's a REAL thing */}
            <ellipse
              cx={quasiparticle.x}
              cy={quasiparticle.y}
              rx={6 + Math.sin(quasiparticle.phase * 3) * 0.5}
              ry={5 + Math.cos(quasiparticle.phase * 2.5) * 0.5}
              fill="url(#quasiGlow)"
              style={{
                transform: `rotate(${quasiparticle.phase * 10}deg)`,
                transformOrigin: `${quasiparticle.x}% ${quasiparticle.y}%`,
              }}
            />
            
            {/* Inner core - definite, real excitation */}
            <circle
              cx={quasiparticle.x}
              cy={quasiparticle.y}
              r={2}
              fill="#ffffff"
              opacity={0.9}
            />
            
            {/* Fluctuating particle indicators */}
            {[...Array(8)].map((_, i) => {
              const angle = (i / 8) * Math.PI * 2 + quasiparticle.phase;
              const dist = 4 + Math.sin(quasiparticle.phase * 4 + i) * 1.5;
              const visible = i < particleCount + 2;
              return (
                <circle
                  key={i}
                  cx={quasiparticle.x + Math.cos(angle) * dist}
                  cy={quasiparticle.y + Math.sin(angle) * dist}
                  r={visible ? 0.6 : 0.2}
                  fill={visible ? '#ffccdd' : '#666688'}
                  opacity={visible ? 0.9 : 0.3}
                  style={{
                    transition: 'all 0.2s ease-out',
                  }}
                />
              );
            })}
          </g>
        </svg>

        {/* Particle count indicator */}
        <div style={{
          position: 'absolute',
          top: '15px',
          right: '15px',
          background: 'rgba(10, 10, 20, 0.8)',
          border: '1px solid rgba(150, 100, 255, 0.3)',
          borderRadius: '8px',
          padding: '12px 16px',
          color: '#e8e8ff',
          fontSize: '0.75rem',
        }}>
          <div style={{ color: '#8888bb', marginBottom: '4px', letterSpacing: '0.1em' }}>
            PARTICLE NUMBER
          </div>
          <div style={{ 
            fontSize: '1.8rem', 
            fontWeight: 500,
            background: 'linear-gradient(90deg, #ff6b9d, #c44dff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            n ≈ {particleCount}
          </div>
          <div style={{ color: '#666688', fontSize: '0.65rem', marginTop: '4px' }}>
            (fluctuating)
          </div>
        </div>

        {/* Reality indicator */}
        <div style={{
          position: 'absolute',
          bottom: '15px',
          left: '15px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <div style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#44ff88',
            boxShadow: '0 0 10px #44ff88',
            animation: 'pulse 2s ease-in-out infinite',
          }} />
          <span style={{ 
            color: '#88bb88', 
            fontSize: '0.7rem',
            letterSpacing: '0.1em',
          }}>
            REAL EXCITATION
          </span>
        </div>
      </div>

      {/* Explanation */}
      <div style={{
        maxWidth: '600px',
        marginTop: '30px',
        padding: '20px',
        background: 'rgba(20, 20, 40, 0.5)',
        borderRadius: '8px',
        border: '1px solid rgba(100, 100, 180, 0.2)',
      }}>
        <p style={{
          color: '#aaaacc',
          fontSize: '0.85rem',
          lineHeight: 1.7,
          margin: 0,
          textAlign: 'center',
        }}>
          The <span style={{ color: '#ff6b9d' }}>quasiparticle</span> is a collective excitation 
          in the lattice—as real as any particle. It carries definite energy and momentum. 
          Yet the <span style={{ color: '#c44dff' }}>number of underlying particles</span> it 
          comprises fluctuates continuously, existing in a superposition of different particle-number states.
        </p>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}
