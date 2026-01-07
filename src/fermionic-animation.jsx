import React, { useState, useEffect, useRef } from 'react';

// Utility functions
const binomial = (n, k) => {
  if (k > n) return 0;
  if (k === 0 || k === n) return 1;
  let result = 1;
  for (let i = 0; i < k; i++) {
    result = result * (n - i) / (i + 1);
  }
  return Math.round(result);
};

const generateFockStates = (M, N) => {
  const states = [];
  const generate = (current, start, remaining) => {
    if (remaining === 0) {
      states.push(current.slice());
      return;
    }
    for (let i = start; i <= M - remaining; i++) {
      current.push(i);
      generate(current, i + 1, remaining - 1);
      current.pop();
    }
  };
  generate([], 0, N);
  return states;
};

const stateToString = (state, M) => {
  const arr = Array(M).fill(0);
  state.forEach(i => arr[i] = 1);
  return arr.join('');
};

// Scene Components
const Scene1 = ({ progress }) => {
  const sites = 6;
  const occupied = [0, 2, 4]; // Example: fermions at positions 0, 2, 4
  
  return (
    <div className="scene-container">
      <h2 className="scene-title" style={{ opacity: Math.min(1, progress * 2) }}>
        Scene 1: The Fermionic System
      </h2>
      
      <div className="lattice-container" style={{ 
        opacity: Math.min(1, progress * 3),
        transform: `translateY(${(1 - Math.min(1, progress * 2)) * 30}px)`
      }}>
        <div className="lattice-label">1D Fermionic Lattice</div>
        <div className="lattice">
          {[...Array(sites)].map((_, i) => (
            <div key={i} className="site-wrapper">
              <div 
                className={`site ${occupied.includes(i) ? 'occupied' : 'empty'}`}
                style={{ 
                  animationDelay: `${i * 0.1}s`,
                  transform: `scale(${Math.min(1, progress * 4 - i * 0.3)})`
                }}
              >
                {occupied.includes(i) ? '●' : '○'}
              </div>
              <div className="site-index">m={i+1}</div>
            </div>
          ))}
        </div>
        <div className="lattice-connections">
          {[...Array(sites - 1)].map((_, i) => (
            <div key={i} className="connection" style={{ 
              opacity: Math.min(1, progress * 4 - 0.5),
              width: progress > 0.3 ? '40px' : '0px'
            }} />
          ))}
        </div>
      </div>
      
      <div className="info-box" style={{ 
        opacity: Math.min(1, (progress - 0.3) * 3),
        transform: `translateX(${(1 - Math.min(1, (progress - 0.3) * 3)) * -50}px)`
      }}>
        <div className="constraint">
          <span className="pauli-icon">⚛</span>
          Pauli exclusion: <span className="highlight">max one fermion per mode</span>
        </div>
      </div>
      
      <div className="example-text" style={{ 
        opacity: Math.min(1, (progress - 0.5) * 3)
      }}>
        Example: <span className="math">N = 3</span> fermions in <span className="math">M = 6</span> modes
      </div>
      
      <div className="state-notation" style={{
        opacity: Math.min(1, (progress - 0.7) * 4)
      }}>
        Current state: <span className="ket">|101010⟩</span>
      </div>
    </div>
  );
};

const Scene2 = ({ progress }) => {
  const M = 6;
  const N = 3;
  const states = generateFockStates(M, N);
  const dim = binomial(M, N);
  const fullDim = Math.pow(2, M);
  
  const visibleStates = Math.floor(progress * states.length * 1.5);
  
  return (
    <div className="scene-container">
      <h2 className="scene-title" style={{ opacity: Math.min(1, progress * 2) }}>
        Scene 2: Hilbert Space Explosion
      </h2>
      
      <div className="hilbert-section" style={{ opacity: Math.min(1, progress * 3) }}>
        <div className="section-label">Fixed-N Fock States (N=3)</div>
        <div className="fock-grid">
          {states.slice(0, Math.min(visibleStates, states.length)).map((state, i) => (
            <div 
              key={i} 
              className="fock-state"
              style={{
                animationDelay: `${i * 0.05}s`,
                opacity: Math.min(1, (progress * 1.5 - i / states.length) * 3)
              }}
            >
              |{stateToString(state, M)}⟩
            </div>
          ))}
        </div>
      </div>
      
      <div className="dimension-box" style={{ 
        opacity: Math.min(1, (progress - 0.3) * 3),
        transform: `scale(${Math.min(1, (progress - 0.3) * 3)})`
      }}>
        <div className="dim-formula">
          dim(ℋ<sub>N=3</sub>) = <span className="binomial">(<sup>6</sup><sub>3</sub>)</span> = <span className="result">{dim}</span>
        </div>
      </div>
      
      {progress > 0.6 && (
        <div className="full-space" style={{ 
          opacity: Math.min(1, (progress - 0.6) * 4)
        }}>
          <div className="section-label highlight-red">Full Fermionic Fock Space</div>
          <div className="full-dim-box">
            <div className="dim-formula large">
              dim(ℋ<sub>full</sub>) = 2<sup>6</sup> = <span className="result exploding">{fullDim}</span>
            </div>
          </div>
          <div className="exponential-warning">
            ⚠ Exponential growth in M
          </div>
        </div>
      )}
      
      {progress > 0.8 && (
        <div className="narration" style={{ opacity: (progress - 0.8) * 5 }}>
          "Quantum evolution requires solving <span className="highlight">one equation per Hilbert-space amplitude</span>."
        </div>
      )}
    </div>
  );
};

const Scene3 = ({ progress }) => {
  const [displayNumber, setDisplayNumber] = useState('2');
  
  useEffect(() => {
    if (progress > 0.3) {
      const exponent = Math.floor((progress - 0.3) * 500000 / 0.7);
      setDisplayNumber(`2^{${Math.min(exponent, 500000).toLocaleString()}}`);
    }
  }, [progress]);
  
  return (
    <div className="scene-container disaster-scene">
      <h2 className="scene-title" style={{ opacity: Math.min(1, progress * 2) }}>
        Scene 3: The Scaling Disaster
      </h2>
      
      <div className="scale-transition" style={{ opacity: Math.min(1, progress * 3) }}>
        <div className="scale-from">
          <span className="crossed">6 modes</span>
        </div>
        <div className="scale-arrow">→</div>
        <div className="scale-to">
          <span className="huge-number">500,000 modes</span>
        </div>
      </div>
      
      <div className="chaos-cloud" style={{ 
        opacity: Math.min(1, (progress - 0.2) * 2),
        transform: `scale(${0.5 + progress * 0.8})`
      }}>
        <div className="cloud-particles">
          {[...Array(50)].map((_, i) => (
            <div 
              key={i} 
              className="particle"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: progress > 0.3 ? 0.6 : 0
              }}
            >
              |...⟩
            </div>
          ))}
        </div>
      </div>
      
      <div className="disaster-number" style={{ 
        opacity: Math.min(1, (progress - 0.4) * 3),
        transform: `scale(${Math.min(1.5, 0.8 + (progress - 0.4) * 2)})`
      }}>
        <div className="number-label">Hilbert Space Dimension:</div>
        <div className="huge-exp">
          2<sup>500,000</sup> ≈ 10<sup>150,000</sup>
        </div>
      </div>
      
      {progress > 0.6 && (
        <div className="comparison" style={{ opacity: (progress - 0.6) * 3 }}>
          <div className="comp-item universe">
            <div className="comp-icon">🌌</div>
            <div className="comp-text">Atoms in universe: ~10<sup>80</sup></div>
          </div>
          <div className="comp-vs">≪</div>
          <div className="comp-item equations">
            <div className="comp-icon">∞</div>
            <div className="comp-text">Equations needed: 10<sup>150,000</sup></div>
          </div>
        </div>
      )}
      
      {progress > 0.8 && (
        <div className="dramatic-text" style={{ opacity: (progress - 0.8) * 5 }}>
          "More equations than atoms in the observable universe."
        </div>
      )}
    </div>
  );
};

const Scene4 = ({ progress }) => {
  return (
    <div className="scene-container phase-space-intro">
      <div className="hard-cut" style={{ 
        opacity: progress < 0.1 ? 1 - progress * 10 : 0,
        background: '#000'
      }} />
      
      <h2 className="scene-title" style={{ 
        opacity: Math.min(1, (progress - 0.1) * 3)
      }}>
        Scene 4: Phase Space Representation
      </h2>
      
      <div className="conceptual-shift" style={{ 
        opacity: Math.min(1, (progress - 0.2) * 3)
      }}>
        <div className="shift-label">Conceptual Shift</div>
      </div>
      
      <div className="majorana-intro" style={{ 
        opacity: Math.min(1, (progress - 0.3) * 3),
        transform: `translateY(${(1 - Math.min(1, (progress - 0.3) * 3)) * 30}px)`
      }}>
        <div className="mode-split">
          <div className="fermionic-mode">
            <div className="mode-label">Fermionic Mode</div>
            <div className="mode-symbol">ĉ<sub>j</sub></div>
          </div>
          <div className="split-arrow">⟶</div>
          <div className="majorana-pair">
            <div className="majorana-op">
              <div className="maj-symbol">γ<sub>2j-1</sub></div>
            </div>
            <div className="majorana-op">
              <div className="maj-symbol">γ<sub>2j</sub></div>
            </div>
            <div className="pair-label">Majorana Pair</div>
          </div>
        </div>
      </div>
      
      <div className="majorana-network" style={{ 
        opacity: Math.min(1, (progress - 0.5) * 3)
      }}>
        <div className="network-label">2M = 12 Majorana Operators</div>
        <div className="network-nodes">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className="majorana-node"
              style={{
                animationDelay: `${i * 0.08}s`,
                opacity: Math.min(1, (progress - 0.5) * 4 - i * 0.05)
              }}
            >
              γ<sub>{i+1}</sub>
            </div>
          ))}
        </div>
      </div>
      
      {progress > 0.7 && (
        <div className="representation-label" style={{ opacity: (progress - 0.7) * 4 }}>
          "Switch representation: <span className="highlight">Fermionic Gaussian / Majorana Phase Space</span>"
        </div>
      )}
    </div>
  );
};

const Scene5 = ({ progress }) => {
  const M = 6;
  const size = 2 * M; // 12x12 matrix
  const independentVars = (size * (size - 1)) / 2;
  
  const matrixCells = [];
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      matrixCells.push({ i, j });
    }
  }
  
  return (
    <div className="scene-container covariance-scene">
      <h2 className="scene-title" style={{ opacity: Math.min(1, progress * 2) }}>
        Scene 5: The Covariance Matrix
      </h2>
      
      <div className="matrix-section" style={{ 
        opacity: Math.min(1, progress * 3),
        transform: `scale(${Math.min(1, 0.8 + progress * 0.3)})`
      }}>
        <div className="matrix-label">2M × 2M Antisymmetric Covariance Matrix (M=6)</div>
        <div className="matrix-grid">
          {matrixCells.map(({ i, j }, idx) => {
            const isUpperTriangular = j > i;
            const isDiagonal = i === j;
            const isLowerTriangular = j < i;
            const cellProgress = progress * 2 - idx * 0.005;
            
            return (
              <div 
                key={idx}
                className={`matrix-cell ${isDiagonal ? 'diagonal' : ''} ${isUpperTriangular ? 'upper' : ''} ${isLowerTriangular ? 'lower' : ''}`}
                style={{
                  opacity: Math.min(1, cellProgress),
                  background: isDiagonal 
                    ? 'rgba(100, 100, 100, 0.3)' 
                    : isUpperTriangular 
                      ? `rgba(220, 50, 50, ${0.3 + (progress > 0.5 ? 0.4 : 0)})` 
                      : 'rgba(50, 50, 80, 0.3)'
                }}
              >
                {isDiagonal ? '0' : isUpperTriangular ? 'x' : '-x'}
              </div>
            );
          })}
        </div>
        <div className="matrix-dims">{size} × {size}</div>
      </div>
      
      <div className="antisymmetry-note" style={{ 
        opacity: Math.min(1, (progress - 0.3) * 3)
      }}>
        <div className="property">
          Antisymmetry: <span className="math">x<sub>ij</sub> = -x<sub>ji</sub></span>
        </div>
        <div className="property">
          Diagonal: <span className="math">x<sub>ii</sub> = 0</span>
        </div>
      </div>
      
      {progress > 0.5 && (
        <div className="highlight-upper" style={{ opacity: (progress - 0.5) * 3 }}>
          <div className="highlight-label">Only upper triangular matters!</div>
        </div>
      )}
      
      <div className="formula-box" style={{ 
        opacity: Math.min(1, (progress - 0.6) * 3)
      }}>
        <div className="formula">
          Independent variables = <span className="frac"><span className="num">(2M)(2M-1)</span><span className="den">2</span></span>
        </div>
        <div className="substitution">
          = <span className="frac"><span className="num">12 × 11</span><span className="den">2</span></span> = <span className="result">{independentVars}</span>
        </div>
      </div>
      
      {progress > 0.8 && (
        <div className="key-insight" style={{ opacity: (progress - 0.8) * 5 }}>
          "These <span className="highlight">{independentVars} numbers</span> are the dynamical variables."
        </div>
      )}
    </div>
  );
};

const Scene6 = ({ progress }) => {
  return (
    <div className="scene-container split-scene">
      <h2 className="scene-title" style={{ opacity: Math.min(1, progress * 2) }}>
        Scene 6: Equations to Solve
      </h2>
      
      <div className="split-container">
        <div className="split-left" style={{ 
          opacity: Math.min(1, progress * 3),
          transform: `translateX(${(1 - Math.min(1, progress * 2)) * -50}px)`
        }}>
          <div className="split-header hilbert-header">Hilbert Space</div>
          
          <div className="amplitude-stack">
            <div className="amplitude-label">Quantum Amplitudes:</div>
            <div className="amplitudes">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="amplitude" style={{
                  opacity: Math.min(1, (progress - 0.1) * 3 - i * 0.1)
                }}>
                  ψ<sub>{i+1}</sub>
                </div>
              ))}
              <div className="amplitude dots">⋮</div>
              <div className="amplitude count">20 states</div>
            </div>
          </div>
          
          <div className="equation-type" style={{ opacity: (progress - 0.3) * 3 }}>
            <div className="eq-label">Each satisfies:</div>
            <div className="schrodinger">iℏ ∂ψ/∂t = Ĥψ</div>
          </div>
          
          {progress > 0.5 && (
            <div className="density-explosion" style={{ opacity: (progress - 0.5) * 3 }}>
              <div className="density-label">Density matrix:</div>
              <div className="density-size">20 × 20 = 400 elements</div>
              <div className="explosion-icon">💥</div>
            </div>
          )}
        </div>
        
        <div className="split-divider" style={{ opacity: Math.min(1, progress * 2) }} />
        
        <div className="split-right" style={{ 
          opacity: Math.min(1, progress * 3),
          transform: `translateX(${(1 - Math.min(1, progress * 2)) * 50}px)`
        }}>
          <div className="split-header phase-header">Phase Space</div>
          
          <div className="variable-stack">
            <div className="variable-label">Covariance Variables:</div>
            <div className="variables">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="variable" style={{
                  opacity: Math.min(1, (progress - 0.1) * 3 - i * 0.1)
                }}>
                  x<sub>{i+1}</sub>
                </div>
              ))}
              <div className="variable dots">⋮</div>
              <div className="variable count">66 variables</div>
            </div>
          </div>
          
          <div className="sde-box" style={{ opacity: (progress - 0.3) * 3 }}>
            <div className="eq-label">Each satisfies SDE:</div>
            <div className="sde">
              <span className="deriv">dx<sub>ij</sub>/dt</span> = A<sub>ij</sub>(x) + Σ<sub>k</sub> B<sub>ij,k</sub>(x) η<sub>k</sub>(t)
            </div>
          </div>
          
          {progress > 0.5 && (
            <div className="stochastic-note" style={{ opacity: (progress - 0.5) * 3 }}>
              <div className="note-label">Stochastic dynamics</div>
              <div className="check-icon">✓ Tractable</div>
            </div>
          )}
        </div>
      </div>
      
      {progress > 0.8 && (
        <div className="comparison-note" style={{ opacity: (progress - 0.8) * 5 }}>
          "One equation per independent phase-space variable"
        </div>
      )}
    </div>
  );
};

const Scene7 = ({ progress }) => {
  const scalingData = [
    { method: 'Hilbert space', scaling: '2^M', color: '#dc3545' },
    { method: 'Fixed-N sector', scaling: '(M choose N)', color: '#fd7e14' },
    { method: 'Majorana phase space', scaling: '~2M²', color: '#28a745' }
  ];
  
  const M = 500000;
  
  return (
    <div className="scene-container scaling-scene">
      <h2 className="scene-title" style={{ opacity: Math.min(1, progress * 2) }}>
        Scene 7: Scaling Comparison
      </h2>
      
      <div className="scaling-table" style={{ 
        opacity: Math.min(1, progress * 3),
        transform: `translateY(${(1 - Math.min(1, progress * 2)) * 30}px)`
      }}>
        <div className="table-header">
          <div className="th">Representation</div>
          <div className="th">Scaling</div>
          <div className="th">M = 500,000</div>
        </div>
        
        {scalingData.map((row, i) => (
          <div 
            key={i} 
            className="table-row"
            style={{
              opacity: Math.min(1, (progress - 0.1) * 4 - i * 0.2),
              borderLeft: `4px solid ${row.color}`
            }}
          >
            <div className="td method">{row.method}</div>
            <div className="td scaling">{row.scaling}</div>
            <div className="td result">
              {i === 0 && <span className="exploding-bar" style={{ width: `${Math.min(100, (progress - 0.3) * 300)}%` }}>→∞</span>}
              {i === 1 && <span className="large-bar" style={{ width: `${Math.min(80, (progress - 0.3) * 200)}%` }}>huge</span>}
              {i === 2 && <span className="manageable-bar" style={{ width: `${Math.min(30, (progress - 0.3) * 100)}%` }}>5×10¹¹</span>}
            </div>
          </div>
        ))}
      </div>
      
      <div className="visual-bars" style={{ opacity: Math.min(1, (progress - 0.4) * 3) }}>
        <div className="bar-container">
          <div className="bar hilbert-bar" style={{ 
            width: progress > 0.5 ? '100%' : '0%',
            background: 'linear-gradient(90deg, #dc3545, #ff6b6b)'
          }}>
            <span className="bar-label">Hilbert: 2^500,000 → ∞</span>
            <span className="overflow">→→→</span>
          </div>
        </div>
        <div className="bar-container">
          <div className="bar phase-bar" style={{ 
            width: progress > 0.6 ? '15%' : '0%',
            background: 'linear-gradient(90deg, #28a745, #5cb85c)'
          }}>
            <span className="bar-label">Phase: ~5×10¹¹</span>
          </div>
        </div>
      </div>
      
      {progress > 0.7 && (
        <div className="key-message" style={{ opacity: (progress - 0.7) * 4 }}>
          <span className="exponential">Exponential quantum complexity</span>
          <span className="arrow">→</span>
          <span className="polynomial">Polynomial stochastic dynamics</span>
        </div>
      )}
    </div>
  );
};

const Scene8 = ({ progress }) => {
  return (
    <div className="scene-container final-scene">
      <div className="final-fade" style={{ opacity: Math.min(1, progress * 2) }}>
        <div className="final-box">
          <h2 className="final-title">Key Takeaway</h2>
          
          <div className="main-message" style={{ 
            opacity: Math.min(1, (progress - 0.2) * 3),
            transform: `translateY(${(1 - Math.min(1, (progress - 0.2) * 3)) * 20}px)`
          }}>
            Fermionic phase-space methods do <span className="emphasis">NOT</span> solve the Schrödinger equation.
          </div>
          
          <div className="secondary-message" style={{ 
            opacity: Math.min(1, (progress - 0.4) * 3)
          }}>
            They solve <span className="highlight">stochastic equations</span> for covariance variables whose statistics reproduce quantum physics.
          </div>
          
          <div className="divider" style={{ 
            width: progress > 0.5 ? '80%' : '0%'
          }} />
          
          <div className="subtext" style={{ 
            opacity: Math.min(1, (progress - 0.6) * 3)
          }}>
            "Quantum complexity is moved from <span className="from">state storage</span> to <span className="to">statistical sampling</span>."
          </div>
          
          <div className="transformation-visual" style={{ 
            opacity: Math.min(1, (progress - 0.7) * 4)
          }}>
            <div className="trans-from">
              <div className="trans-icon">🌊</div>
              <div className="trans-label">Wavefunction</div>
              <div className="trans-scale">2^M amplitudes</div>
            </div>
            <div className="trans-arrow">⟹</div>
            <div className="trans-to">
              <div className="trans-icon">📊</div>
              <div className="trans-label">Statistics</div>
              <div className="trans-scale">~M² samples</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Animation Component
export default function FermionicAnimation() {
  const [currentScene, setCurrentScene] = useState(1);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const animationRef = useRef(null);
  
  const totalScenes = 8;
  const sceneDuration = 8000; // 8 seconds per scene
  
  useEffect(() => {
    if (isPlaying) {
      const startTime = Date.now() - sceneProgress * sceneDuration;
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(1, elapsed / sceneDuration);
        setSceneProgress(progress);
        
        if (progress >= 1 && autoPlay && currentScene < totalScenes) {
          setCurrentScene(prev => prev + 1);
          setSceneProgress(0);
        } else if (progress < 1) {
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
    }
  }, [isPlaying, currentScene, autoPlay]);
  
  const handleSceneChange = (scene) => {
    setCurrentScene(scene);
    setSceneProgress(0);
    setIsPlaying(false);
  };
  
  const renderScene = () => {
    switch (currentScene) {
      case 1: return <Scene1 progress={sceneProgress} />;
      case 2: return <Scene2 progress={sceneProgress} />;
      case 3: return <Scene3 progress={sceneProgress} />;
      case 4: return <Scene4 progress={sceneProgress} />;
      case 5: return <Scene5 progress={sceneProgress} />;
      case 6: return <Scene6 progress={sceneProgress} />;
      case 7: return <Scene7 progress={sceneProgress} />;
      case 8: return <Scene8 progress={sceneProgress} />;
      default: return <Scene1 progress={sceneProgress} />;
    }
  };
  
  return (
    <div className="animation-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap');
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        .animation-container {
          width: 100%;
          min-height: 100vh;
          background: linear-gradient(135deg, #0a0a12 0%, #12121f 50%, #0a0a12 100%);
          color: #e8e8f0;
          font-family: 'IBM Plex Sans', sans-serif;
          overflow: hidden;
        }
        
        .scene-container {
          width: 100%;
          min-height: calc(100vh - 140px);
          padding: 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          position: relative;
        }
        
        .scene-title {
          font-size: 28px;
          font-weight: 600;
          color: #fff;
          margin-bottom: 40px;
          text-align: center;
          letter-spacing: 0.5px;
        }
        
        /* Controls */
        .controls {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(10, 10, 18, 0.95);
          backdrop-filter: blur(10px);
          padding: 20px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 100;
        }
        
        .scene-nav {
          display: flex;
          gap: 8px;
        }
        
        .scene-btn {
          width: 36px;
          height: 36px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.05);
          color: #888;
          border-radius: 6px;
          cursor: pointer;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          transition: all 0.2s ease;
        }
        
        .scene-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }
        
        .scene-btn.active {
          background: rgba(220, 50, 50, 0.3);
          border-color: #dc3545;
          color: #fff;
        }
        
        .play-controls {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        
        .play-btn {
          padding: 10px 24px;
          background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
          border: none;
          color: #fff;
          border-radius: 6px;
          cursor: pointer;
          font-family: 'IBM Plex Sans', sans-serif;
          font-weight: 500;
          font-size: 14px;
          transition: all 0.2s ease;
        }
        
        .play-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(220, 50, 50, 0.3);
        }
        
        .auto-play-toggle {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #888;
          font-size: 13px;
        }
        
        .auto-play-toggle input {
          accent-color: #dc3545;
        }
        
        .progress-bar {
          flex: 1;
          max-width: 300px;
          height: 4px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
          margin: 0 20px;
          overflow: hidden;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #dc3545, #ff6b6b);
          border-radius: 2px;
          transition: width 0.1s linear;
        }
        
        /* Scene 1 - Fermionic System */
        .lattice-container {
          margin-bottom: 40px;
        }
        
        .lattice-label {
          text-align: center;
          font-size: 14px;
          color: #888;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        
        .lattice {
          display: flex;
          gap: 30px;
          justify-content: center;
          position: relative;
        }
        
        .site-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
        
        .site {
          width: 50px;
          height: 50px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          transition: all 0.3s ease;
        }
        
        .site.occupied {
          background: rgba(220, 50, 50, 0.3);
          border-color: #dc3545;
          color: #ff6b6b;
          box-shadow: 0 0 20px rgba(220, 50, 50, 0.3);
        }
        
        .site.empty {
          color: #555;
        }
        
        .site-index {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: #666;
        }
        
        .lattice-connections {
          position: absolute;
          top: 25px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 30px;
          padding-left: 50px;
        }
        
        .connection {
          height: 2px;
          background: rgba(255, 255, 255, 0.2);
          transition: width 0.5s ease;
        }
        
        .info-box {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 20px 30px;
          margin: 20px 0;
        }
        
        .constraint {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 16px;
        }
        
        .pauli-icon {
          font-size: 24px;
          color: #dc3545;
        }
        
        .highlight {
          color: #ff6b6b;
          font-weight: 500;
        }
        
        .example-text {
          font-size: 20px;
          margin-top: 30px;
        }
        
        .math {
          font-family: 'IBM Plex Mono', monospace;
          color: #ff6b6b;
          font-weight: 500;
        }
        
        .state-notation {
          margin-top: 30px;
          font-size: 18px;
        }
        
        .ket {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 24px;
          color: #ff6b6b;
          background: rgba(220, 50, 50, 0.1);
          padding: 8px 16px;
          border-radius: 4px;
        }
        
        /* Scene 2 - Hilbert Space */
        .hilbert-section {
          width: 100%;
          max-width: 800px;
          margin-bottom: 30px;
        }
        
        .section-label {
          font-size: 16px;
          color: #888;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .fock-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 10px;
        }
        
        .fock-state {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 10px;
          border-radius: 4px;
          text-align: center;
          animation: fadeInUp 0.3s ease forwards;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .dimension-box {
          background: linear-gradient(135deg, rgba(220, 50, 50, 0.1) 0%, rgba(220, 50, 50, 0.05) 100%);
          border: 1px solid rgba(220, 50, 50, 0.3);
          border-radius: 8px;
          padding: 20px 40px;
          margin: 30px 0;
        }
        
        .dim-formula {
          font-size: 20px;
          font-family: 'IBM Plex Mono', monospace;
        }
        
        .binomial {
          display: inline-block;
          text-align: center;
          vertical-align: middle;
          margin: 0 5px;
        }
        
        .binomial sup, .binomial sub {
          display: block;
          font-size: 14px;
          line-height: 1.2;
        }
        
        .result {
          color: #ff6b6b;
          font-weight: 600;
          font-size: 28px;
        }
        
        .full-space {
          margin-top: 40px;
          text-align: center;
        }
        
        .highlight-red {
          color: #dc3545;
        }
        
        .full-dim-box {
          margin: 20px 0;
        }
        
        .dim-formula.large {
          font-size: 28px;
        }
        
        .result.exploding {
          animation: pulse 0.5s ease infinite;
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        .exponential-warning {
          color: #fd7e14;
          font-size: 14px;
          margin-top: 10px;
        }
        
        .narration {
          margin-top: 40px;
          font-size: 18px;
          font-style: italic;
          color: #aaa;
          text-align: center;
          max-width: 600px;
        }
        
        /* Scene 3 - Disaster */
        .disaster-scene {
          background: radial-gradient(circle at center, rgba(220, 50, 50, 0.1) 0%, transparent 70%);
        }
        
        .scale-transition {
          display: flex;
          align-items: center;
          gap: 30px;
          margin-bottom: 40px;
        }
        
        .scale-from .crossed {
          text-decoration: line-through;
          color: #666;
          font-size: 24px;
        }
        
        .scale-arrow {
          font-size: 32px;
          color: #dc3545;
        }
        
        .scale-to .huge-number {
          font-size: 36px;
          font-weight: 600;
          color: #ff6b6b;
        }
        
        .chaos-cloud {
          position: relative;
          width: 400px;
          height: 200px;
          margin: 30px 0;
        }
        
        .cloud-particles {
          position: relative;
          width: 100%;
          height: 100%;
        }
        
        .particle {
          position: absolute;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          color: rgba(255, 255, 255, 0.5);
          animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
        
        .disaster-number {
          text-align: center;
          margin: 30px 0;
        }
        
        .number-label {
          font-size: 16px;
          color: #888;
          margin-bottom: 10px;
        }
        
        .huge-exp {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 36px;
          color: #dc3545;
        }
        
        .comparison {
          display: flex;
          align-items: center;
          gap: 40px;
          margin-top: 40px;
        }
        
        .comp-item {
          text-align: center;
        }
        
        .comp-icon {
          font-size: 48px;
          margin-bottom: 10px;
        }
        
        .comp-text {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
        }
        
        .comp-vs {
          font-size: 32px;
          color: #dc3545;
        }
        
        .dramatic-text {
          margin-top: 40px;
          font-size: 22px;
          font-style: italic;
          color: #ff6b6b;
          text-align: center;
        }
        
        /* Scene 4 - Phase Space */
        .phase-space-intro {
          position: relative;
        }
        
        .hard-cut {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 10;
          pointer-events: none;
        }
        
        .conceptual-shift {
          margin-bottom: 40px;
        }
        
        .shift-label {
          font-size: 24px;
          font-weight: 300;
          color: #28a745;
          text-transform: uppercase;
          letter-spacing: 4px;
        }
        
        .majorana-intro {
          margin: 40px 0;
        }
        
        .mode-split {
          display: flex;
          align-items: center;
          gap: 40px;
        }
        
        .fermionic-mode, .majorana-pair {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 30px;
          text-align: center;
        }
        
        .mode-label, .pair-label {
          font-size: 12px;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 15px;
        }
        
        .mode-symbol {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 32px;
          color: #fff;
        }
        
        .split-arrow {
          font-size: 32px;
          color: #28a745;
        }
        
        .majorana-pair {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .majorana-pair > div:first-child {
          display: flex;
          gap: 20px;
        }
        
        .majorana-op {
          background: rgba(40, 167, 69, 0.1);
          border: 1px solid rgba(40, 167, 69, 0.3);
          border-radius: 8px;
          padding: 20px;
        }
        
        .maj-symbol {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 24px;
          color: #5cb85c;
        }
        
        .majorana-network {
          margin-top: 40px;
        }
        
        .network-label {
          font-size: 16px;
          color: #888;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .network-nodes {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          justify-content: center;
          max-width: 500px;
        }
        
        .majorana-node {
          width: 50px;
          height: 50px;
          background: rgba(40, 167, 69, 0.1);
          border: 1px solid rgba(40, 167, 69, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: #5cb85c;
          animation: nodeAppear 0.3s ease forwards;
        }
        
        @keyframes nodeAppear {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        .representation-label {
          margin-top: 40px;
          font-size: 18px;
          font-style: italic;
          color: #aaa;
        }
        
        /* Scene 5 - Covariance Matrix */
        .covariance-scene {
          padding-top: 30px;
        }
        
        .matrix-section {
          margin-bottom: 30px;
        }
        
        .matrix-label {
          font-size: 14px;
          color: #888;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .matrix-grid {
          display: grid;
          grid-template-columns: repeat(12, 28px);
          gap: 2px;
          background: rgba(255, 255, 255, 0.05);
          padding: 10px;
          border-radius: 8px;
        }
        
        .matrix-cell {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          border-radius: 2px;
          transition: all 0.3s ease;
        }
        
        .matrix-cell.diagonal {
          color: #666;
        }
        
        .matrix-cell.upper {
          color: #ff6b6b;
        }
        
        .matrix-cell.lower {
          color: #555;
        }
        
        .matrix-dims {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: #666;
          margin-top: 10px;
          text-align: center;
        }
        
        .antisymmetry-note {
          display: flex;
          gap: 40px;
          margin: 20px 0;
        }
        
        .property {
          font-size: 16px;
        }
        
        .property .math {
          font-size: 16px;
        }
        
        .highlight-upper {
          margin: 20px 0;
        }
        
        .highlight-label {
          color: #ff6b6b;
          font-weight: 500;
          font-size: 18px;
        }
        
        .formula-box {
          background: rgba(40, 167, 69, 0.1);
          border: 1px solid rgba(40, 167, 69, 0.3);
          border-radius: 8px;
          padding: 20px 40px;
          margin: 30px 0;
          text-align: center;
        }
        
        .formula {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 18px;
          margin-bottom: 15px;
        }
        
        .frac {
          display: inline-flex;
          flex-direction: column;
          vertical-align: middle;
          text-align: center;
          margin: 0 10px;
        }
        
        .frac .num {
          border-bottom: 1px solid #888;
          padding-bottom: 2px;
        }
        
        .frac .den {
          padding-top: 2px;
        }
        
        .substitution {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 20px;
        }
        
        .key-insight {
          margin-top: 30px;
          font-size: 20px;
          font-style: italic;
          color: #aaa;
        }
        
        /* Scene 6 - Split Screen */
        .split-scene {
          padding: 30px;
        }
        
        .split-container {
          display: flex;
          width: 100%;
          max-width: 1000px;
          gap: 20px;
        }
        
        .split-left, .split-right {
          flex: 1;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 30px;
        }
        
        .split-divider {
          width: 1px;
          background: rgba(255, 255, 255, 0.2);
        }
        
        .split-header {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 25px;
          padding-bottom: 15px;
          border-bottom: 2px solid;
        }
        
        .hilbert-header {
          color: #dc3545;
          border-color: #dc3545;
        }
        
        .phase-header {
          color: #28a745;
          border-color: #28a745;
        }
        
        .amplitude-stack, .variable-stack {
          margin-bottom: 25px;
        }
        
        .amplitude-label, .variable-label {
          font-size: 14px;
          color: #888;
          margin-bottom: 15px;
        }
        
        .amplitudes, .variables {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        
        .amplitude, .variable {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          padding: 8px 12px;
          border-radius: 4px;
        }
        
        .amplitude {
          background: rgba(220, 50, 50, 0.1);
          border: 1px solid rgba(220, 50, 50, 0.3);
          color: #ff6b6b;
        }
        
        .variable {
          background: rgba(40, 167, 69, 0.1);
          border: 1px solid rgba(40, 167, 69, 0.3);
          color: #5cb85c;
        }
        
        .amplitude.dots, .variable.dots {
          background: transparent;
          border: none;
        }
        
        .amplitude.count, .variable.count {
          background: transparent;
          border: none;
          font-weight: 600;
        }
        
        .equation-type, .sde-box {
          margin-bottom: 25px;
        }
        
        .eq-label {
          font-size: 12px;
          color: #888;
          margin-bottom: 10px;
          text-transform: uppercase;
        }
        
        .schrodinger {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 18px;
          color: #ff6b6b;
        }
        
        .sde {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          color: #5cb85c;
          line-height: 1.6;
        }
        
        .deriv {
          color: #fff;
        }
        
        .density-explosion {
          background: rgba(220, 50, 50, 0.1);
          border: 1px solid rgba(220, 50, 50, 0.3);
          border-radius: 8px;
          padding: 20px;
          text-align: center;
        }
        
        .density-label {
          font-size: 12px;
          color: #888;
          margin-bottom: 10px;
        }
        
        .density-size {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 18px;
          color: #ff6b6b;
          margin-bottom: 10px;
        }
        
        .explosion-icon {
          font-size: 32px;
        }
        
        .stochastic-note {
          background: rgba(40, 167, 69, 0.1);
          border: 1px solid rgba(40, 167, 69, 0.3);
          border-radius: 8px;
          padding: 20px;
          text-align: center;
        }
        
        .note-label {
          font-size: 14px;
          color: #888;
          margin-bottom: 10px;
        }
        
        .check-icon {
          font-size: 20px;
          color: #5cb85c;
          font-weight: 600;
        }
        
        .comparison-note {
          margin-top: 30px;
          font-size: 18px;
          font-style: italic;
          color: #aaa;
          text-align: center;
        }
        
        /* Scene 7 - Scaling */
        .scaling-scene {
          padding-top: 30px;
        }
        
        .scaling-table {
          width: 100%;
          max-width: 800px;
          margin-bottom: 40px;
        }
        
        .table-header {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 20px;
          padding: 15px 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px 8px 0 0;
        }
        
        .th {
          font-size: 12px;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .table-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 20px;
          padding: 15px 20px;
          background: rgba(255, 255, 255, 0.02);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .td {
          font-size: 14px;
        }
        
        .td.method {
          font-weight: 500;
        }
        
        .td.scaling {
          font-family: 'IBM Plex Mono', monospace;
        }
        
        .td.result {
          position: relative;
        }
        
        .exploding-bar, .large-bar, .manageable-bar {
          display: inline-block;
          height: 24px;
          line-height: 24px;
          padding: 0 10px;
          border-radius: 4px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          transition: width 1s ease;
          overflow: hidden;
          white-space: nowrap;
        }
        
        .exploding-bar {
          background: linear-gradient(90deg, #dc3545, #ff6b6b);
          color: #fff;
        }
        
        .large-bar {
          background: linear-gradient(90deg, #fd7e14, #ffc107);
          color: #000;
        }
        
        .manageable-bar {
          background: linear-gradient(90deg, #28a745, #5cb85c);
          color: #fff;
        }
        
        .visual-bars {
          width: 100%;
          max-width: 800px;
          margin: 30px 0;
        }
        
        .bar-container {
          margin-bottom: 15px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
          overflow: hidden;
        }
        
        .bar {
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 15px;
          transition: width 1.5s ease;
          position: relative;
        }
        
        .bar-label {
          font-size: 12px;
          color: #fff;
          white-space: nowrap;
        }
        
        .overflow {
          animation: scrollRight 0.5s linear infinite;
        }
        
        @keyframes scrollRight {
          from { transform: translateX(0); }
          to { transform: translateX(10px); }
        }
        
        .key-message {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 40px;
          font-size: 20px;
        }
        
        .exponential {
          color: #dc3545;
          font-weight: 500;
        }
        
        .arrow {
          font-size: 28px;
          color: #888;
        }
        
        .polynomial {
          color: #28a745;
          font-weight: 500;
        }
        
        /* Scene 8 - Final */
        .final-scene {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 140px);
        }
        
        .final-fade {
          width: 100%;
          display: flex;
          justify-content: center;
        }
        
        .final-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 60px;
          max-width: 800px;
          text-align: center;
        }
        
        .final-title {
          font-size: 28px;
          font-weight: 300;
          color: #888;
          margin-bottom: 40px;
          text-transform: uppercase;
          letter-spacing: 4px;
        }
        
        .main-message {
          font-size: 24px;
          line-height: 1.6;
          margin-bottom: 30px;
        }
        
        .main-message .emphasis {
          color: #dc3545;
          font-weight: 700;
          font-size: 28px;
        }
        
        .secondary-message {
          font-size: 20px;
          line-height: 1.6;
          color: #aaa;
          margin-bottom: 30px;
        }
        
        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          margin: 40px auto;
          transition: width 0.8s ease;
        }
        
        .subtext {
          font-size: 18px;
          font-style: italic;
          color: #888;
          margin-bottom: 40px;
        }
        
        .subtext .from {
          color: #dc3545;
        }
        
        .subtext .to {
          color: #28a745;
        }
        
        .transformation-visual {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 40px;
          margin-top: 40px;
        }
        
        .trans-from, .trans-to {
          text-align: center;
        }
        
        .trans-icon {
          font-size: 48px;
          margin-bottom: 15px;
        }
        
        .trans-label {
          font-size: 18px;
          font-weight: 500;
          margin-bottom: 8px;
        }
        
        .trans-from .trans-label {
          color: #dc3545;
        }
        
        .trans-to .trans-label {
          color: #28a745;
        }
        
        .trans-scale {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 14px;
          color: #666;
        }
        
        .trans-arrow {
          font-size: 36px;
          color: #888;
        }
      `}</style>
      
      {renderScene()}
      
      <div className="controls">
        <div className="scene-nav">
          {[...Array(totalScenes)].map((_, i) => (
            <button
              key={i}
              className={`scene-btn ${currentScene === i + 1 ? 'active' : ''}`}
              onClick={() => handleSceneChange(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
        
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${sceneProgress * 100}%` }}
          />
        </div>
        
        <div className="play-controls">
          <button 
            className="play-btn"
            onClick={() => {
              if (sceneProgress >= 1) setSceneProgress(0);
              setIsPlaying(!isPlaying);
            }}
          >
            {isPlaying ? '⏸ Pause' : '▶ Play Scene'}
          </button>
          
          <label className="auto-play-toggle">
            <input
              type="checkbox"
              checked={autoPlay}
              onChange={(e) => setAutoPlay(e.target.checked)}
            />
            Auto-advance
          </label>
        </div>
      </div>
    </div>
  );
}
