import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, BrainCircuit, Camera, Cpu, GitBranch, Layers } from 'lucide-react';
import projectPlacementImg from '../assets/project-placement.jpg';
import projectTrafficImg from '../assets/project-traffic.jpg';

const TRAFFIC_NODES = [
  { id: 'north-bus', label: 'Bus // Class', top: '14%', left: '72%', w: '14%', h: '16%' },
  { id: 'west-sedan', label: 'Vehicle // Flow', top: '31%', left: '25%', w: '11%', h: '11%' },
  { id: 'south-lane', label: 'Lane // Queue', top: '72%', left: '26%', w: '13%', h: '13%' },
] as const;

const SIGNAL_PHASES = [
  { id: 'ns', label: 'N-S Adaptive Green', color: '#34d399', axis: 'North-South Priority' },
  { id: 'ew', label: 'E-W Flow Sync', color: '#38bdf8', axis: 'East-West Priority' },
] as const;

const TRAFFIC_PIPELINE = ['Frame Capture', 'YOLO Detection', 'Density Logic', 'Signal Phase'] as const;

export function TrafficMockup() {
  const prefersReduced = useReducedMotion();
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const stepTimer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % TRAFFIC_PIPELINE.length);
    }, 1500);
    const phaseTimer = window.setInterval(() => {
      setPhaseIdx((prev) => (prev + 1) % SIGNAL_PHASES.length);
    }, 4500);
    return () => {
      window.clearInterval(stepTimer);
      window.clearInterval(phaseTimer);
    };
  }, [prefersReduced]);

  const currentPhase = SIGNAL_PHASES[phaseIdx];

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[#0b0d13] shadow-2xl">
      {/* Animated isometric intersection artwork */}
      <motion.img
        src={projectTrafficImg}
        alt="Intelligent Traffic Light Control System isometric computer vision intersection"
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center select-none"
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [1.03, 1.09, 1.03],
                x: [0, -8, 0],
                y: [0, -5, 0],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Editorial vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 38%, rgba(8, 10, 16, 0.72) 100%)',
        }}
      />

      {/* Animated CV Radar Sweep */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-16"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(56, 189, 248, 0.22) 50%, rgba(56, 189, 248, 0.02) 100%)',
            borderBottom: '1px solid rgba(56, 189, 248, 0.45)',
          }}
          animate={{ top: ['-18%', '108%'] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Pulsing YOLO Detection Target Brackets */}
      {TRAFFIC_NODES.map((node, index) => (
        <motion.div
          key={node.id}
          aria-hidden="true"
          style={{ top: node.top, left: node.left, width: node.w, height: node.h }}
          className="pointer-events-none absolute rounded-md border border-sky-400/55 bg-sky-400/5"
          animate={
            prefersReduced
              ? undefined
              : {
                  opacity: [0.45, 0.95, 0.45],
                  scale: [0.98, 1.03, 0.98],
                }
          }
          transition={{
            duration: 2.6,
            delay: index * 0.7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <span className=" -top-4 left-0 hidden rounded bg-[#0b101b]/90 px-1.5 py-0.5 font-mono text-[8px] tracking-wider text-sky-300 uppercase backdrop-blur-sm sm:inline-block absolute whitespace-nowrap">
            {node.label}
          </span>
        </motion.div>
      ))}

      {/* Top HUD Bar */}
      <div className="absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[10px] tracking-wider text-sky-200 backdrop-blur-md">
          <Camera className="h-3 w-3 text-sky-400" aria-hidden="true" />
          <span>YOLO // OPENCV STREAM</span>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        </div>

        {/* Interactive Signal Phase Controller */}
        <button
          type="button"
          onClick={() => setPhaseIdx((prev) => (prev + 1) % SIGNAL_PHASES.length)}
          aria-label="Toggle adaptive traffic signal priority"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 font-mono text-[10px] text-white/90 backdrop-blur-md transition-colors hover:border-white/35 cursor-pointer"
        >
          <span
            className="h-2 w-2 rounded-full transition-colors"
            style={{
              backgroundColor: currentPhase.color,
              boxShadow: `0 0 10px ${currentPhase.color}`,
            }}
          />
          <span>{currentPhase.axis}</span>
        </button>
      </div>

      {/* Bottom Live Pipeline Strip */}
      <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/12 bg-black/65 p-2.5 backdrop-blur-md">
        <div className="grid grid-cols-4 gap-1.5">
          {TRAFFIC_PIPELINE.map((step, idx) => {
            const isActive = idx === activeStep;
            return (
              <div
                key={step}
                className={`rounded-lg border px-2 py-1.5 text-center transition-all duration-300 ${
                  isActive
                    ? 'border-sky-400/70 bg-sky-400/15 text-sky-100'
                    : 'border-white/10 bg-white/[0.03] text-white/55'
                }`}
              >
                <div className="flex items-center justify-center gap-1 font-mono text-[8px] tracking-wider uppercase sm:text-[9px]">
                  <Activity
                    className={`hidden h-2.5 w-2.5 sm:inline-block ${
                      isActive ? 'text-sky-400' : 'text-white/35'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{step}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const PLACEMENT_NODES = [
  { id: 'n1', top: '53%', left: '38%', color: '#a78bfa' },
  { id: 'n2', top: '57%', left: '61%', color: '#60a5fa' },
  { id: 'n3', top: '69%', left: '49%', color: '#818cf8' },
  { id: 'n4', top: '81%', left: '50%', color: '#c084fc' },
] as const;

const ML_MODELS = [
  {
    id: 'rf',
    label: 'Random Forest',
    pipeline: 'Ensemble Decision Trees',
    accent: '#818cf8',
  },
  {
    id: 'lr',
    label: 'Logistic Regression',
    pipeline: 'Linear Probability Boundary',
    accent: '#38bdf8',
  },
] as const;

const INPUT_FEATURES = ['CGPA Profile', 'Aptitude Score', 'Coding Stack', 'Internships'] as const;

export function PlacementMockup() {
  const prefersReduced = useReducedMotion();
  const [modelIdx, setModelIdx] = useState(0);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const featureTimer = window.setInterval(() => {
      setActiveFeatureIdx((prev) => (prev + 1) % INPUT_FEATURES.length);
    }, 1600);
    return () => window.clearInterval(featureTimer);
  }, [prefersReduced]);

  const activeModel = ML_MODELS[modelIdx];

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[#0c0d14] shadow-2xl">
      {/* Animated isometric ML architecture artwork */}
      <motion.img
        src={projectPlacementImg}
        alt="Placement Prediction System isometric machine learning decision network"
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center select-none"
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [1.02, 1.07, 1.02],
                y: [0, -6, 0],
              }
        }
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Soft diagonal specular glass sweep */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-40 -skew-x-12 opacity-30"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.28), transparent)',
          }}
          animate={{ left: ['-30%', '130%'] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.4 }}
        />
      )}

      {/* Editorial vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 38%, rgba(8, 9, 15, 0.72) 100%)',
        }}
      />

      {/* Pulsing Crystalline Neural Nodes */}
      {PLACEMENT_NODES.map((node, index) => (
        <motion.span
          key={node.id}
          aria-hidden="true"
          style={{
            top: node.top,
            left: node.left,
            backgroundColor: node.color,
            boxShadow: `0 0 18px ${node.color}`,
          }}
          className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          animate={
            prefersReduced
              ? undefined
              : {
                  scale: [0.85, 1.65, 0.85],
                  opacity: [0.35, 0.95, 0.35],
                }
          }
          transition={{
            duration: 2.4,
            delay: index * 0.55,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Top HUD Bar with Interactive Classifier Switcher */}
      <div className="absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[10px] tracking-wider text-violet-200 backdrop-blur-md">
          <BrainCircuit className="h-3 w-3 text-violet-400" aria-hidden="true" />
          <span>SCIKIT-LEARN // FASTAPI</span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/60 p-1 backdrop-blur-md">
          {ML_MODELS.map((model, idx) => {
            const selected = idx === modelIdx;
            return (
              <button
                key={model.id}
                type="button"
                onClick={() => setModelIdx(idx)}
                className={`rounded-full px-2.5 py-1 font-mono text-[9px] transition-all cursor-pointer ${
                  selected
                    ? 'bg-white/18 text-white shadow-sm'
                    : 'text-white/55 hover:text-white/85'
                }`}
              >
                {model.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Live Feature Vector Bar */}
      <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/12 bg-black/65 p-2.5 backdrop-blur-md">
        <div className="mb-2 flex items-center justify-between px-1 font-mono text-[9px] tracking-wider text-white/75 uppercase">
          <span className="inline-flex items-center gap-1.5">
            <GitBranch className="h-3 w-3 text-violet-400" aria-hidden="true" />
            <span>{activeModel.pipeline}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-sky-300">
            <Layers className="h-2.5 w-2.5" aria-hidden="true" />
            <span>Feature Encoding</span>
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {INPUT_FEATURES.map((feat, idx) => {
            const active = idx === activeFeatureIdx;
            return (
              <div
                key={feat}
                className={`rounded-lg border px-2 py-1.5 text-center font-mono text-[8px] transition-all duration-300 sm:text-[9px] ${
                  active
                    ? 'border-violet-400/70 bg-violet-400/18 text-violet-100'
                    : 'border-white/10 bg-white/[0.03] text-white/55'
                }`}
              >
                <span className="inline-flex items-center justify-center gap-1 truncate">
                  <Cpu
                    className={`hidden h-2.5 w-2.5 sm:inline-block ${
                      active ? 'text-violet-300' : 'text-white/35'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{feat}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
