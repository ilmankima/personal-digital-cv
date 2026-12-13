import React from 'react';

interface SkillIconProps {
  name: string;
  className?: string;
}

/**
 * Custom crisp SVG engineering & brand logos (zero generic emoji icons, zero green).
 */
export function SkillIcon({ name, className = 'h-5 w-5' }: SkillIconProps) {
  switch (name) {
    case 'Code2':
      // Python interlaced serpents mark (blue & slate)
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 2.5c-4.3 0-4 1.9-4 1.9v2h4.1v.6H6.3S3.5 6.7 3.5 11.1c0 4.4 2.4 4.2 2.4 4.2h1.5v-2s-.1-2.4 2.4-2.4h4.1s2.3 0 2.3-2.2V4.7s.3-2.2-4.3-2.2Zm-2.2 1.3a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#0369A1"
          />
          <path
            d="M12.1 21.5c4.3 0 4-1.9 4-1.9v-2H12v-.6h5.7s2.8.3 2.8-4.1c0-4.4-2.4-4.2-2.4-4.2h-1.5v2s.1 2.4-2.4 2.4h-4.1s-2.3 0-2.3 2.2v4s-.3 2.2 4.3 2.2Zm2.2-1.3a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'Network':
      // Cisco-style 9-bar wave bridge mark
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          {[
            [3, 9, 13],
            [5.2, 7, 13],
            [7.5, 4.5, 13],
            [9.8, 7, 13],
            [12, 9, 13],
            [14.2, 7, 13],
            [16.5, 4.5, 13],
            [18.8, 7, 13],
            [21, 9, 13],
          ].map(([x, y1, y2], idx) => (
            <line
              key={idx}
              x1={x}
              y1={y1}
              x2={x}
              y2={y2}
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          ))}
          <path
            d="M4 17.5h16"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'CircuitBoard':
      // Arduino-style infinity + / - logo
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M7.5 8.2a3.8 3.8 0 1 0 0 7.6c2.6 0 4.5-3.8 4.5-3.8s1.9-3.8 4.5-3.8a3.8 3.8 0 1 1 0 7.6c-2.6 0-4.5-3.8-4.5-3.8S10.1 8.2 7.5 8.2Z"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <path d="M6.2 12h2.6M15.2 12h2.6M16.5 10.7v2.6" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'HardDrive':
      // Raspberry Pi geometric multi-node berry emblem
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M8 5.5c1.5-1.5 3.5-.5 4 1 .5-1.5 2.5-2.5 4-1 1 1 .5 2.5-1 3H9c-1.5-.5-2-2-1-3Z"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="13.5" r="5.8" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="10.2" cy="12" r="1" fill="#38BDF8" />
          <circle cx="13.8" cy="12" r="1" fill="#38BDF8" />
          <circle cx="12" cy="15.2" r="1.1" fill="currentColor" />
        </svg>
      );

    case 'BrainCircuit':
      // NVIDIA / Jetson Edge AI geometric eye-spiral mark (blue/slate)
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M6.5 12c2.2-3 4.8-3.8 7-3.2 2.1.6 3.3 2.1 3.3 3.4 0 1.6-1.4 3.1-3.6 3.1-1.8 0-3.1-1.1-3.1-2.5 0-1.1.9-1.9 2-1.9"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Cpu':
      // ESP32 SoC QFN package mark
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#38BDF8" />
          <path
            d="M9 3v3m3-3v3m3-3v3M9 18v3m3-3v3m3-3v3M3 9h3m-3 3h3m-3 3h3M18 9h3m-3 3h3m-3 3h3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Layers':
      // Custom PCB copper traces & vias mark
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3.5" y="4" width="17" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="8" cy="8.5" r="1.5" fill="#38BDF8" />
          <circle cx="16" cy="15.5" r="1.5" fill="#38BDF8" />
          <path
            d="M9.5 8.5H13l3 3v2.5M8 10v5.5h6.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Radio':
      // RF Antenna tower wave emblem
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="9" r="2" fill="#38BDF8" />
          <path
            d="M8.5 5.5a5 5 0 0 0 0 7M15.5 5.5a5 5 0 0 1 0 7M5.5 3a9 9 0 0 0 0 12M18.5 3a9 9 0 0 1 0 12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M12 11v9.5M8.5 20.5h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'Activity':
      // Spectrum Analyzer FFT peaks
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M5.5 16.5h2l1.5-4 1.5 4h1l1.5-8.5 1.5 8.5h1.5l1-3 1.5 3"
            stroke="#38BDF8"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'AudioWaveform':
      // Oscilloscope pure sine trace
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M5 12c1.5-4.5 3-4.5 4.5 0s3 4.5 4.5 0 3-4.5 4.5 0"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Gauge':
      // RF Test & Measurement precision dial
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4.5 16.5a8.5 8.5 0 1 1 15 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 14l4.2-4.8" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="14" r="1.8" fill="currentColor" />
        </svg>
      );

    case 'Terminal':
      // SCPI / CLI prompt mark
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="m7.5 9.5 3 2.5-3 2.5" stroke="#38BDF8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="12.5" y1="14.5" x2="16.5" y2="14.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'Waves':
      // DSP modulated waveform
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M3 12h2l2-6 2.5 12L12 4l2.5 16L17 9l2 3h2"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Cable':
      // Fiber Optic core beam
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M3 8.5h14l4 3.5-4 3.5H3V8.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M5 12h11.5" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'Server':
      // Enterprise LAN rack node
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="6.5" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
          <rect x="4" y="13.5" width="16" height="6.5" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="8" cy="7.2" r="1" fill="#38BDF8" />
          <circle cx="8" cy="16.7" r="1" fill="#38BDF8" />
          <line x1="12" y1="7.2" x2="17" y2="7.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="12" y1="16.7" x2="17" y2="16.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'Globe':
      // TCP/IP packet routing globe
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
          <ellipse cx="12" cy="12" rx="3.8" ry="8.5" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="3.8" y1="12" x2="20.2" y2="12" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'GitBranch':
      // VLAN & OSPF topology graph
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="6" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18" cy="8" r="2.2" stroke="#38BDF8" strokeWidth="1.7" />
          <circle cx="6" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M6 8.2v7.6M8.2 18c4.5 0 9.8-2.8 9.8-7.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'ShieldCheck':
      // Network security / verification badge
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 3 5 6v5.5c0 4.6 3 8.3 7 9.5 4-1.2 7-4.9 7-9.5V6l-7-3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="m9 12 2 2 4-4" stroke="#38BDF8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Box':
      // 3D Printer extruder & isometric cube
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="m12 3 7.5 4.2v9.6L12 21l-7.5-4.2V7.2L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M12 12v9m0-9 7.5-4.8M12 12 4.5 7.2" stroke="#38BDF8" strokeWidth="1.6" />
        </svg>
      );

    case 'Scissors':
      // Acrylic Laser Cutter beam head
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M9 4h6l-1.5 6h-3L9 4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <line x1="12" y1="10" x2="12" y2="19.5" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <path d="M5 19.5h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'Ruler':
      // CAD Technical Drawing geometry
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 20 20 4v16H4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M11 20v-2m3 2v-3m3 3v-2" stroke="#38BDF8" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    default:
      // Industrial controller / engineering module mark
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="5" width="16" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
          <line x1="8" y1="9.5" x2="16" y2="9.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="8" y1="14.5" x2="13.5" y2="14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}
