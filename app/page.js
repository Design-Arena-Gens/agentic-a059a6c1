'use client';

import { useState } from 'react';

export default function Home() {
  const [rotation, setRotation] = useState(0);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #004D98 0%, #A50044 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      color: 'white'
    }}>
      <h1 style={{
        fontSize: '3rem',
        marginBottom: '10px',
        textAlign: 'center',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
      }}>
        FC BARCELONA
      </h1>
      <h2 style={{
        fontSize: '1.5rem',
        marginBottom: '40px',
        textAlign: 'center',
        opacity: 0.9
      }}>
        Home Jersey 2025 - Design Mockup
      </h2>

      <div style={{
        perspective: '1000px',
        marginBottom: '30px'
      }}>
        <div style={{
          transform: `rotateY(${rotation}deg)`,
          transition: 'transform 0.6s',
          transformStyle: 'preserve-3d'
        }}>
          <svg width="400" height="500" viewBox="0 0 400 500" style={{
            filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.4))'
          }}>
            {/* Jersey Body */}
            <path d="M 100 80 L 60 120 L 60 400 Q 60 450 100 460 L 300 460 Q 340 450 340 400 L 340 120 L 300 80 L 280 100 L 260 90 L 240 100 L 200 80 L 160 100 L 140 90 L 120 100 Z"
              fill="url(#blaugranaGradient)"
              stroke="#004D98"
              strokeWidth="2"/>

            {/* Gradient Definition */}
            <defs>
              <linearGradient id="blaugranaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#004D98', stopOpacity: 1 }} />
                <stop offset="50%" style={{ stopColor: '#A50044', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#004D98', stopOpacity: 1 }} />
              </linearGradient>
              <linearGradient id="collarGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#A50044', stopOpacity: 1 }} />
                <stop offset="50%" style={{ stopColor: '#FCBF49', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#A50044', stopOpacity: 1 }} />
              </linearGradient>
            </defs>

            {/* Stripes Pattern */}
            <g opacity="0.3">
              <rect x="100" y="100" width="200" height="15" fill="#A50044"/>
              <rect x="100" y="130" width="200" height="15" fill="#A50044"/>
              <rect x="100" y="160" width="200" height="15" fill="#A50044"/>
              <rect x="100" y="250" width="200" height="15" fill="#004D98"/>
              <rect x="100" y="280" width="200" height="15" fill="#004D98"/>
            </g>

            {/* Collar */}
            <ellipse cx="200" cy="85" rx="40" ry="15" fill="url(#collarGradient)" stroke="#FCBF49" strokeWidth="2"/>

            {/* Sleeve Cuffs */}
            <path d="M 60 120 Q 50 130 55 145 L 75 145 Q 70 130 60 120" fill="#FCBF49"/>
            <path d="M 340 120 Q 350 130 345 145 L 325 145 Q 330 130 340 120" fill="#FCBF49"/>

            {/* Barcelona Crest */}
            <g transform="translate(160, 110)">
              <rect x="0" y="0" width="80" height="100" rx="5" fill="#FCBF49" stroke="#A50044" strokeWidth="3"/>
              <rect x="5" y="5" width="70" height="30" fill="#A50044"/>
              <rect x="5" y="40" width="70" height="25" fill="#004D98"/>
              <rect x="5" y="70" width="70" height="25" fill="#A50044"/>
              <text x="40" y="27" fontSize="20" fontWeight="bold" fill="#FCBF49" textAnchor="middle">FCB</text>
              <circle cx="40" cy="52" r="8" fill="white"/>
            </g>

            {/* Spotify Logo (Main Sponsor) */}
            <g transform="translate(140, 230)">
              <rect x="0" y="0" width="120" height="40" rx="5" fill="rgba(255,255,255,0.95)"/>
              <text x="60" y="28" fontSize="24" fontWeight="bold" fill="#1DB954" textAnchor="middle">Spotify</text>
            </g>

            {/* Nike Swoosh */}
            <g transform="translate(320, 120)">
              <path d="M 0 15 Q 15 5 25 10 Q 15 12 5 18 Z" fill="white" opacity="0.9"/>
            </g>

            {/* Side Stripes */}
            <rect x="65" y="150" width="8" height="250" fill="#FCBF49" opacity="0.8"/>
            <rect x="327" y="150" width="8" height="250" fill="#FCBF49" opacity="0.8"/>

            {/* Decorative Pattern */}
            <g opacity="0.15">
              {[...Array(20)].map((_, i) => (
                <circle key={i} cx={120 + (i % 5) * 40} cy={150 + Math.floor(i / 5) * 60} r="5" fill="white"/>
              ))}
            </g>

            {/* Player Number */}
            <text x="200" y="430" fontSize="48" fontWeight="bold" fill="white" textAnchor="middle" opacity="0.9">10</text>
          </svg>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setRotation(rotation - 90)}
          style={{
            padding: '12px 24px',
            margin: '0 10px',
            fontSize: '16px',
            backgroundColor: '#FCBF49',
            color: '#004D98',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
          }}
        >
          ← Rotate Left
        </button>
        <button
          onClick={() => setRotation(rotation + 90)}
          style={{
            padding: '12px 24px',
            margin: '0 10px',
            fontSize: '16px',
            backgroundColor: '#FCBF49',
            color: '#004D98',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
          }}
        >
          Rotate Right →
        </button>
      </div>

      <div style={{
        backgroundColor: 'rgba(255,255,255,0.1)',
        padding: '20px 40px',
        borderRadius: '12px',
        marginTop: '20px',
        maxWidth: '600px',
        backdropFilter: 'blur(10px)'
      }}>
        <h3 style={{ marginTop: 0, fontSize: '1.5rem' }}>Design Features:</h3>
        <ul style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
          <li><strong>Blaugrana Gradient:</strong> Modern interpretation of Barcelona's iconic colors</li>
          <li><strong>Spotify Sponsor:</strong> Main chest sponsor in prominent white</li>
          <li><strong>Nike Swoosh:</strong> Official kit manufacturer logo</li>
          <li><strong>Gold Accents:</strong> Collar and sleeve cuffs in Barcelona gold</li>
          <li><strong>FCB Crest:</strong> Traditional Barcelona badge design</li>
          <li><strong>Side Stripes:</strong> Gold vertical stripes for modern aesthetics</li>
        </ul>
      </div>

      <p style={{
        marginTop: '30px',
        opacity: 0.8,
        fontSize: '0.9rem'
      }}>
        © 2025 FC Barcelona Jersey Design Mockup
      </p>
    </div>
  );
}
