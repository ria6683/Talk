import React, { useState, useEffect, useRef } from 'react';

const QuasiparticleAnimation = () => {
  const [scene, setScene] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const animationRef = useRef(null);
  
  const scenes = [
    { name: 'Introduction', duration: 8000 },
    { name: 'Quasiparticles', duration: 15000 },
    { name: 'Particles', duration: 12000 },
    { name: 'Contrast', duration: 10000 }
  ];
  
  const totalDuration = scenes.reduce((acc, s) => acc + s.duration, 0);
  
  useEffect(() => {
    if (!isPlaying) return;
    
    const startTime = Date.now() - progress * totalDuration;
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min(elapsed / totalDuration, 1);
      setProgress(newProgress);
      
      let accumulated = 0;
      for (let i = 0; i < scenes.length; i++) {
        if (elapsed < accumulated + scenes[i].duration) {
          setScene(i);
          break;
        }
        accumulated += scenes[i].duration;
      }
      
      if (newProgress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setIsPlaying(false);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, progress]);
  
  const getSceneProgress = () => {
    let accumulated = 0;
    for (let i = 0; i < scene; i++) {
      accumulated += scenes[i].duration;
    }
    const currentTime = progress * totalDuration - accumulated;
    return Math.max(0, Math.min(1, currentTime / scenes[scene].duration));
  };
  
  const sceneProgress = getSceneProgress();
  
  // Crystal Lattice Component
  const CrystalLattice = ({ opacity = 1, scale = 1 }) => {
    const atoms = [];
    const gridSize = 6;
    const spacing = 35;
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const time = Date.now() / 1000;
        const vibX = Math.sin(time * 3 + i * 0.5 + j * 0.3) * 2;
        const vibY = Math.cos(time * 2.5 + i * 0.3 + j * 0.5) * 2;
        
        atoms.push(
          <g key={`atom-${i}-${j}`}>
            <circle
              cx={i * spacing + vibX}
              cy={j * spacing + vibY}
              r={4}
              fill="rgba(100, 200, 255, 0.8)"
              filter="url(#glow-blue)"
            />
            {i < gridSize - 1 && (
              <line
                x1={i * spacing + vibX}
                y1={j * spacing + vibY}
                x2={(i + 1) * spacing + Math.sin(time * 3 + (i + 1) * 0.5 + j * 0.3) * 2}
                y2={j * spacing + Math.cos(time * 2.5 + (i + 1) * 0.3 + j * 0.5) * 2}
                stroke="rgba(80, 180, 220, 0.3)"
                strokeWidth={1}
              />
            )}
            {j < gridSize - 1 && (
              <line
                x1={i * spacing + vibX}
                y1={j * spacing + vibY}
                x2={i * spacing + Math.sin(time * 3 + i * 0.5 + (j + 1) * 0.3) * 2}
                y2={(j + 1) * spacing + Math.cos(time * 2.5 + i * 0.3 + (j + 1) * 0.5) * 2}
                stroke="rgba(80, 180, 220, 0.3)"
                strokeWidth={1}
              />
            )}
          </g>
        );
      }
    }
    
    return (
      <g 
        transform={`translate(30, 60) scale(${scale})`} 
        opacity={opacity}
        style={{ transition: 'opacity 1s ease-out' }}
      >
        {atoms}
      </g>
    );
  };
  
  // Phonon Wave Component
  const Phonon = ({ visible, y = 100 }) => {
    const time = Date.now() / 1000;
    const points = [];
    
    for (let x = 0; x < 200; x += 5) {
      const wave = Math.sin((x - time * 80) * 0.05) * 15;
      points.push(`${x},${y + wave}`);
    }
    
    return visible ? (
      <g opacity={0.9}>
        <polyline
          points={points.join(' ')}
          fill="none"
          stroke="url(#phonon-gradient)"
          strokeWidth={3}
          filter="url(#glow-green)"
        />
        {showLabels && (
          <text x={210} y={y} fill="#4ade80" fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Phonon
          </text>
        )}
      </g>
    ) : null;
  };
  
  // Magnon Spin Wave Component
  const Magnon = ({ visible, y = 160 }) => {
    const time = Date.now() / 1000;
    const spins = [];
    
    for (let i = 0; i < 10; i++) {
      const phase = (i - time * 2) * 0.8;
      const angle = Math.sin(phase) * 60;
      const x = 20 + i * 20;
      
      spins.push(
        <g key={i} transform={`translate(${x}, ${y})`}>
          <line
            x1={0}
            y1={8}
            x2={0}
            y2={-8}
            stroke="rgba(34, 211, 238, 0.6)"
            strokeWidth={2}
            transform={`rotate(${angle})`}
          />
          <polygon
            points="0,-12 -3,-6 3,-6"
            fill="#22d3ee"
            transform={`rotate(${angle})`}
            filter="url(#glow-cyan)"
          />
        </g>
      );
    }
    
    return visible ? (
      <g>
        {spins}
        {showLabels && (
          <text x={210} y={y + 5} fill="#22d3ee" fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Magnon
          </text>
        )}
      </g>
    ) : null;
  };
  
  // Exciton Component
  const Exciton = ({ visible, cx = 100, cy = 230 }) => {
    const time = Date.now() / 1000;
    const electronAngle = time * 2;
    const holeAngle = time * 2 + Math.PI;
    const orbitRadius = 18;
    
    return visible ? (
      <g>
        <ellipse
          cx={cx}
          cy={cy}
          rx={orbitRadius + 5}
          ry={orbitRadius}
          fill="none"
          stroke="rgba(147, 51, 234, 0.3)"
          strokeWidth={1}
          strokeDasharray="3,3"
        />
        <circle
          cx={cx + Math.cos(electronAngle) * orbitRadius}
          cy={cy + Math.sin(electronAngle) * (orbitRadius - 5)}
          r={5}
          fill="#3b82f6"
          filter="url(#glow-blue)"
        />
        <circle
          cx={cx + Math.cos(holeAngle) * orbitRadius}
          cy={cy + Math.sin(holeAngle) * (orbitRadius - 5)}
          r={5}
          fill="#f472b6"
          filter="url(#glow-pink)"
        />
        <text x={cx - 8} y={cy + 3} fill="#fff" fontSize="8" fontFamily="'JetBrains Mono', monospace">e⁻h⁺</text>
        {showLabels && (
          <text x={210} y={cy + 5} fill="#a78bfa" fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Exciton
          </text>
        )}
      </g>
    ) : null;
  };
  
  // Cooper Pair Component
  const CooperPair = ({ visible, y = 290 }) => {
    const time = Date.now() / 1000;
    const x = 60 + Math.sin(time * 0.5) * 30;
    
    const phononCloud = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + time;
      const r = 25 + Math.sin(time * 2 + i) * 5;
      phononCloud.push(
        <circle
          key={i}
          cx={x + Math.cos(angle) * r}
          cy={y + Math.sin(angle) * r * 0.6}
          r={2}
          fill="rgba(74, 222, 128, 0.4)"
        />
      );
    }
    
    return visible ? (
      <g>
        <ellipse
          cx={x}
          cy={y}
          rx={30}
          ry={18}
          fill="rgba(74, 222, 128, 0.1)"
          stroke="rgba(74, 222, 128, 0.3)"
          strokeWidth={1}
          strokeDasharray="4,2"
        />
        {phononCloud}
        <circle cx={x - 8} cy={y} r={5} fill="#60a5fa" filter="url(#glow-blue)" />
        <circle cx={x + 8} cy={y} r={5} fill="#60a5fa" filter="url(#glow-blue)" />
        <path
          d={`M ${x - 3} ${y - 8} Q ${x} ${y - 15} ${x + 3} ${y - 8}`}
          fill="none"
          stroke="rgba(96, 165, 250, 0.5)"
          strokeWidth={1}
        />
        {showLabels && (
          <text x={210} y={y + 5} fill="#4ade80" fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Cooper Pair
          </text>
        )}
      </g>
    ) : null;
  };
  
  // Anyon Component with Braiding
  const Anyon = ({ visible, y = 355 }) => {
    const time = Date.now() / 1000;
    
    const pathData = `
      M 30 ${y}
      C 50 ${y - 20}, 70 ${y + 20}, 90 ${y}
      C 110 ${y - 20}, 130 ${y + 20}, 150 ${y}
    `;
    
    const anyonPos1 = 30 + ((time * 30) % 120);
    const anyonPos2 = 90 + ((time * 30 + 60) % 120);
    
    return visible ? (
      <g>
        <rect
          x={20}
          y={y - 25}
          width={180}
          height={50}
          fill="rgba(139, 92, 246, 0.1)"
          stroke="rgba(139, 92, 246, 0.3)"
          strokeWidth={1}
          rx={3}
        />
        <text x={25} y={y - 12} fill="rgba(139, 92, 246, 0.6)" fontSize="8" fontFamily="'JetBrains Mono', monospace">
          2D Surface
        </text>
        <path
          d={pathData}
          fill="none"
          stroke="rgba(167, 139, 250, 0.4)"
          strokeWidth={2}
          strokeDasharray="5,3"
        />
        <circle
          cx={anyonPos1}
          cy={y + Math.sin(anyonPos1 * 0.05) * 15}
          r={6}
          fill="#8b5cf6"
          filter="url(#glow-purple)"
        />
        <circle
          cx={anyonPos2 > 150 ? anyonPos2 - 120 : anyonPos2}
          cy={y + Math.sin((anyonPos2 > 150 ? anyonPos2 - 120 : anyonPos2) * 0.05) * 15}
          r={6}
          fill="#c084fc"
          filter="url(#glow-purple)"
        />
        {showLabels && (
          <text x={210} y={y + 5} fill="#a78bfa" fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Anyons
          </text>
        )}
      </g>
    ) : null;
  };
  
  // Spacetime Grid for Right Panel
  const SpacetimeGrid = ({ opacity = 1 }) => {
    const lines = [];
    const gridSpacing = 25;
    
    for (let i = 0; i <= 10; i++) {
      lines.push(
        <line
          key={`h-${i}`}
          x1={0}
          y1={i * gridSpacing}
          x2={250}
          y2={i * gridSpacing}
          stroke="rgba(255, 215, 0, 0.1)"
          strokeWidth={0.5}
        />
      );
      lines.push(
        <line
          key={`v-${i}`}
          x1={i * gridSpacing}
          y1={0}
          x2={i * gridSpacing}
          y2={400}
          stroke="rgba(255, 215, 0, 0.1)"
          strokeWidth={0.5}
        />
      );
    }
    
    return <g opacity={opacity}>{lines}</g>;
  };
  
  // Electron Wave Packet
  const Electron = ({ visible, x = 60, y = 80 }) => {
    const time = Date.now() / 1000;
    const points = [];
    
    for (let dx = -30; dx <= 30; dx += 2) {
      const envelope = Math.exp(-(dx * dx) / 200);
      const wave = Math.sin((dx - time * 20) * 0.3) * envelope * 15;
      points.push(`${x + dx},${y + wave}`);
    }
    
    return visible ? (
      <g>
        <polyline
          points={points.join(' ')}
          fill="none"
          stroke="#fbbf24"
          strokeWidth={2}
          filter="url(#glow-gold)"
        />
        <circle cx={x} cy={y} r={8} fill="rgba(251, 191, 36, 0.3)" />
        <circle cx={x} cy={y} r={4} fill="#fbbf24" filter="url(#glow-gold)" />
        {showLabels && (
          <text x={x + 40} y={y + 4} fill="#fbbf24" fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Electron (e⁻)
          </text>
        )}
      </g>
    ) : null;
  };
  
  // Proton/Neutron in Nucleus
  const Nucleus = ({ visible, cx = 80, cy = 170 }) => {
    const time = Date.now() / 1000;
    
    const nucleons = [
      { type: 'proton', angle: 0, r: 12 },
      { type: 'neutron', angle: Math.PI / 3, r: 12 },
      { type: 'proton', angle: 2 * Math.PI / 3, r: 12 },
      { type: 'neutron', angle: Math.PI, r: 12 },
      { type: 'proton', angle: 4 * Math.PI / 3, r: 12 },
      { type: 'neutron', angle: 5 * Math.PI / 3, r: 12 },
    ];
    
    return visible ? (
      <g>
        <circle
          cx={cx}
          cy={cy}
          r={28}
          fill="rgba(255, 215, 0, 0.1)"
          stroke="rgba(255, 215, 0, 0.3)"
          strokeWidth={1}
          filter="url(#glow-gold)"
        />
        {nucleons.map((n, i) => {
          const wobble = Math.sin(time * 2 + i) * 2;
          const x = cx + Math.cos(n.angle + time * 0.3) * (n.r + wobble);
          const y = cy + Math.sin(n.angle + time * 0.3) * (n.r + wobble);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={6}
              fill={n.type === 'proton' ? '#ef4444' : '#94a3b8'}
              filter="url(#glow-gold)"
            />
          );
        })}
        {showLabels && (
          <text x={cx + 35} y={cy + 4} fill="#fcd34d" fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Nucleus (p⁺, n)
          </text>
        )}
      </g>
    ) : null;
  };
  
  // Photon Wave
  const Photon = ({ visible, y = 260 }) => {
    const time = Date.now() / 1000;
    const ePoints = [];
    const bPoints = [];
    
    for (let x = 0; x < 180; x += 3) {
      const phase = (x - time * 100) * 0.05;
      const eWave = Math.sin(phase) * 20;
      const bWave = Math.cos(phase) * 20;
      ePoints.push(`${x + 20},${y + eWave}`);
      bPoints.push(`${x + 20},${y + bWave}`);
    }
    
    return visible ? (
      <g>
        <polyline
          points={ePoints.join(' ')}
          fill="none"
          stroke="#fbbf24"
          strokeWidth={2}
          filter="url(#glow-gold)"
        />
        <polyline
          points={bPoints.join(' ')}
          fill="none"
          stroke="#f97316"
          strokeWidth={2}
          opacity={0.7}
        />
        <circle cx={100 + (time * 50) % 100} cy={y} r={4} fill="#fff" filter="url(#glow-white)" />
        {showLabels && (
          <g>
            <text x={205} y={y - 15} fill="#fbbf24" fontSize="9" fontFamily="'JetBrains Mono', monospace">
              E-field
            </text>
            <text x={205} y={y + 15} fill="#f97316" fontSize="9" fontFamily="'JetBrains Mono', monospace">
              B-field
            </text>
            <text x={205} y={y} fill="#fff" fontSize="11" fontFamily="'JetBrains Mono', monospace">
              Photon (γ)
            </text>
          </g>
        )}
      </g>
    ) : null;
  };
  
  // Neutrino
  const Neutrino = ({ visible, y = 340 }) => {
    const time = Date.now() / 1000;
    const x = 20 + (time * 40) % 180;
    
    const matter = [];
    for (let i = 0; i < 5; i++) {
      matter.push(
        <circle
          key={i}
          cx={50 + i * 35}
          cy={y}
          r={12}
          fill="rgba(148, 163, 184, 0.2)"
          stroke="rgba(148, 163, 184, 0.3)"
          strokeWidth={1}
        />
      );
    }
    
    return visible ? (
      <g>
        {matter}
        <circle
          cx={x}
          cy={y}
          r={4}
          fill="rgba(255, 255, 255, 0.6)"
          filter="url(#glow-white)"
        />
        <line
          x1={x - 20}
          y1={y}
          x2={x}
          y2={y}
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth={1}
          strokeDasharray="3,3"
        />
        {showLabels && (
          <text x={205} y={y + 4} fill="rgba(255, 255, 255, 0.7)" fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Neutrino (ν)
          </text>
        )}
      </g>
    ) : null;
  };
  
  // Determine visibility based on scene and progress
  const getQuasiparticleVisibility = () => {
    if (scene === 0) return { phonon: sceneProgress > 0.3, magnon: false, exciton: false, cooper: false, anyon: false };
    if (scene === 1) {
      return {
        phonon: sceneProgress > 0.1,
        magnon: sceneProgress > 0.25,
        exciton: sceneProgress > 0.4,
        cooper: sceneProgress > 0.6,
        anyon: sceneProgress > 0.8
      };
    }
    if (scene === 3) {
      const fadeOut = sceneProgress < 0.4;
      return { phonon: fadeOut, magnon: fadeOut, exciton: fadeOut, cooper: fadeOut, anyon: fadeOut };
    }
    return { phonon: true, magnon: true, exciton: true, cooper: true, anyon: true };
  };
  
  const getParticleVisibility = () => {
    if (scene === 0) return { electron: sceneProgress > 0.3, nucleus: false, photon: false, neutrino: false };
    if (scene === 2) {
      return {
        electron: sceneProgress > 0.1,
        nucleus: sceneProgress > 0.3,
        photon: sceneProgress > 0.5,
        neutrino: sceneProgress > 0.7
      };
    }
    if (scene === 3) return { electron: true, nucleus: true, photon: true, neutrino: true };
    return { electron: true, nucleus: true, photon: true, neutrino: true };
  };
  
  const qVis = getQuasiparticleVisibility();
  const pVis = getParticleVisibility();
  
  const latticeOpacity = scene === 3 ? Math.max(0, 1 - sceneProgress * 2.5) : 1;
  const gridOpacity = scene === 3 && sceneProgress > 0.3 ? Math.max(0.3, 1 - (sceneProgress - 0.3) * 1.5) : 1;
  
  const restart = () => {
    setProgress(0);
    setScene(0);
    setIsPlaying(true);
  };
  
  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };
  
  return (
    <div style={{
      width: '100%',
      height: '100vh',
      background: 'linear-gradient(135deg, #0a0a0f 0%, #0f1419 50%, #0a0a0f 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
      padding: '20px',
      boxSizing: 'border-box',
      overflow: 'hidden'
    }}>
      {/* Title */}
      <div style={{
        color: '#fff',
        fontSize: '18px',
        fontWeight: '300',
        letterSpacing: '4px',
        marginBottom: '20px',
        textTransform: 'uppercase',
        opacity: 0.9
      }}>
        Quasiparticles vs Fundamental Particles
      </div>
      
      {/* Main Animation Container */}
      <div style={{
        display: 'flex',
        gap: '4px',
        background: 'rgba(0, 0, 0, 0.4)',
        borderRadius: '12px',
        padding: '20px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 0 60px rgba(0, 0, 0, 0.5)'
      }}>
        {/* Left Panel - Quasiparticles */}
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute',
            top: '-30px',
            left: '50%',
            transform: 'translateX(-50%)',
            color: '#4ade80',
            fontSize: '12px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            opacity: 0.8
          }}>
            Quasiparticles (Emergent)
          </div>
          
          <svg width="300" height="420" style={{ background: 'rgba(0, 20, 30, 0.3)', borderRadius: '8px' }}>
            <defs>
              <filter id="glow-blue" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="glow-green" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="glow-cyan" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="glow-pink" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="glow-purple" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <linearGradient id="phonon-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3"/>
                <stop offset="50%" stopColor="#4ade80" stopOpacity="1"/>
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0.3"/>
              </linearGradient>
            </defs>
            
            <CrystalLattice opacity={latticeOpacity} />
            <Phonon visible={qVis.phonon && latticeOpacity > 0.3} />
            <Magnon visible={qVis.magnon && latticeOpacity > 0.3} />
            <Exciton visible={qVis.exciton && latticeOpacity > 0.3} />
            <CooperPair visible={qVis.cooper && latticeOpacity > 0.3} />
            <Anyon visible={qVis.anyon && latticeOpacity > 0.3} />
            
            {/* Dissolving effect text */}
            {scene === 3 && sceneProgress > 0.3 && (
              <text
                x="150"
                y="210"
                textAnchor="middle"
                fill="#ef4444"
                fontSize="14"
                fontFamily="'JetBrains Mono', monospace"
                opacity={Math.min(1, (sceneProgress - 0.3) * 3)}
              >
                Dissolving...
              </text>
            )}
          </svg>
        </div>
        
        {/* Divider */}
        <div style={{
          width: '2px',
          background: 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.2) 20%, rgba(255,255,255,0.2) 80%, transparent 100%)',
          margin: '0 10px'
        }} />
        
        {/* Right Panel - Fundamental Particles */}
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute',
            top: '-30px',
            left: '50%',
            transform: 'translateX(-50%)',
            color: '#fbbf24',
            fontSize: '12px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            opacity: 0.8
          }}>
            Particles (Fundamental)
          </div>
          
          <svg width="300" height="420" style={{ background: 'rgba(20, 15, 0, 0.3)', borderRadius: '8px' }}>
            <defs>
              <filter id="glow-gold" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="glow-white" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            <SpacetimeGrid opacity={gridOpacity} />
            <Electron visible={pVis.electron} />
            <Nucleus visible={pVis.nucleus} />
            <Photon visible={pVis.photon} />
            <Neutrino visible={pVis.neutrino} />
            
            {/* Persistence text */}
            {scene === 3 && sceneProgress > 0.5 && (
              <text
                x="150"
                y="400"
                textAnchor="middle"
                fill="#4ade80"
                fontSize="14"
                fontFamily="'JetBrains Mono', monospace"
                opacity={Math.min(1, (sceneProgress - 0.5) * 3)}
              >
                Still existing...
              </text>
            )}
          </svg>
        </div>
      </div>
      
      {/* Contrast Text */}
      {scene === 3 && sceneProgress > 0.6 && (
        <div style={{
          display: 'flex',
          gap: '60px',
          marginTop: '25px',
          opacity: Math.min(1, (sceneProgress - 0.6) * 3)
        }}>
          <div style={{
            color: '#4ade80',
            fontSize: '13px',
            padding: '10px 20px',
            background: 'rgba(74, 222, 128, 0.1)',
            borderRadius: '6px',
            border: '1px solid rgba(74, 222, 128, 0.3)'
          }}>
            Quasiparticles require a medium
          </div>
          <div style={{
            color: '#fbbf24',
            fontSize: '13px',
            padding: '10px 20px',
            background: 'rgba(251, 191, 36, 0.1)',
            borderRadius: '6px',
            border: '1px solid rgba(251, 191, 36, 0.3)'
          }}>
            Particles exist independently
          </div>
        </div>
      )}
      
      {/* Scene Indicator & Controls */}
      <div style={{
        marginTop: '25px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '15px'
      }}>
        {/* Progress Bar */}
        <div style={{
          width: '400px',
          height: '4px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '2px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${progress * 100}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #4ade80, #fbbf24)',
            transition: 'width 0.1s linear'
          }} />
        </div>
        
        {/* Scene Labels */}
        <div style={{
          display: 'flex',
          gap: '20px',
          fontSize: '11px',
          color: 'rgba(255, 255, 255, 0.5)'
        }}>
          {scenes.map((s, i) => (
            <div
              key={i}
              style={{
                color: scene === i ? '#fff' : 'rgba(255, 255, 255, 0.4)',
                fontWeight: scene === i ? '600' : '400',
                transition: 'color 0.3s'
              }}
            >
              {s.name}
            </div>
          ))}
        </div>
        
        {/* Control Buttons */}
        <div style={{ display: 'flex', gap: '15px' }}>
          <button
            onClick={togglePlay}
            style={{
              padding: '8px 20px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '6px',
              color: '#fff',
              cursor: 'pointer',
              fontSize: '12px',
              letterSpacing: '1px'
            }}
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>
          <button
            onClick={restart}
            style={{
              padding: '8px 20px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '6px',
              color: '#fff',
              cursor: 'pointer',
              fontSize: '12px',
              letterSpacing: '1px'
            }}
          >
            ↺ Restart
          </button>
          <button
            onClick={() => setShowLabels(!showLabels)}
            style={{
              padding: '8px 20px',
              background: showLabels ? 'rgba(74, 222, 128, 0.2)' : 'rgba(255, 255, 255, 0.1)',
              border: `1px solid ${showLabels ? 'rgba(74, 222, 128, 0.4)' : 'rgba(255, 255, 255, 0.2)'}`,
              borderRadius: '6px',
              color: '#fff',
              cursor: 'pointer',
              fontSize: '12px',
              letterSpacing: '1px'
            }}
          >
            {showLabels ? '🏷 Labels On' : '🏷 Labels Off'}
          </button>
        </div>
      </div>
      
      {/* Footer Attribution */}
      <div style={{
        marginTop: '20px',
        fontSize: '10px',
        color: 'rgba(255, 255, 255, 0.3)',
        letterSpacing: '2px'
      }}>
        CONDENSED MATTER & QFT EDUCATIONAL VISUALIZATION
      </div>
    </div>
  );
};

export default QuasiparticleAnimation;
