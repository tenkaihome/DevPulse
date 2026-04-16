'use client';

import React, { useState, useEffect } from 'react';
import Timer from '@/components/Timer';
import SoundGrid from '@/components/SoundGrid';
import Radio from '@/components/Radio';
import DonationModal from '@/components/DonationModal';
import TaskManager from '@/components/TaskManager';
import { Settings, Coffee, Image as ImageIcon, Zap } from 'lucide-react';
import Image from 'next/image';

const backgrounds = [
  { id: 'default', url: '/background.png', name: 'Cyber City' },
  { id: 'forest',  url: '/bg2.png',        name: 'Secret Garden' },
  { id: 'cafe',    url: '/bg3.png',         name: 'Midnight Cafe' },
];

export default function Home() {
  const [currentBg, setCurrentBg]     = useState(backgrounds[0]);
  const [isDonationOpen, setDonation] = useState(false);
  const [showBgMenu, setShowBgMenu]   = useState(false);

  const [focusSeconds, setFocusSeconds] = useState(0);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  useEffect(() => {
    const savedFocus = localStorage.getItem('scriptflow_focus_secs');
    const savedSessions = localStorage.getItem('scriptflow_sessions');
    if (savedFocus) setFocusSeconds(parseInt(savedFocus, 10));
    if (savedSessions) setSessionsCompleted(parseInt(savedSessions, 10));
  }, []);

  const handleTick = (mode: 'focus' | 'break') => {
    if (mode === 'focus') {
      setFocusSeconds(prev => {
        const newVal = prev + 1;
        localStorage.setItem('scriptflow_focus_secs', newVal.toString());
        return newVal;
      });
    }
  };

  const handleSessionComplete = (mode: 'focus' | 'break') => {
    if (mode === 'focus') {
      setSessionsCompleted(prev => {
        const newVal = prev + 1;
        localStorage.setItem('scriptflow_sessions', newVal.toString());
        return newVal;
      });
    }
  };

  const dailyGoalSeconds = 14400; // 4 hours
  const progressPercent = Math.min(100, Math.round((focusSeconds / dailyGoalSeconds) * 100));
  const focusTimeHr = (focusSeconds / 3600).toFixed(1);

  return (
    <>
      {/* ── Background ── */}
      <div className="bg-image" style={{ backgroundImage: `url('${currentBg.url}')` }} />

      {/* ── HEADER ── */}
      <header className="site-header">
        <div className="site-header-inner">
          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Image src="/logo.png" alt="ScriptFlow" width={34} height={34} priority className="logo-img" />
            </div>
            <div>
              <h1 style={{ fontSize: 20, fontWeight: 900, color: '#ff0055', letterSpacing: '0.1em', lineHeight: 1, display: 'flex', alignItems: 'center', gap: 8, textShadow: '0 0 10px #ff0055' }}>
                DEVPULSE <Zap size={18} style={{ color: '#00ccff', fill: '#00ccff' }} />
              </h1>
              <p style={{ fontSize: 10, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.4em', fontWeight: 700, marginTop: 5 }}>
                Cybernetics
              </p>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Scene */}
            <div style={{ position: 'relative' }}>
              <button className="btn btn-ghost" onClick={() => setShowBgMenu(v => !v)}>
                <ImageIcon size={15} style={{ color: '#a78bfa' }} /> Scene
              </button>
              {showBgMenu && (
                <div className="scene-dropdown">
                  {backgrounds.map(bg => (
                    <button
                      key={bg.id}
                      className={`scene-item ${currentBg.id === bg.id ? 'active' : ''}`}
                      onClick={() => { setCurrentBg(bg); setShowBgMenu(false); }}
                    >
                      {bg.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="btn-icon"><Settings size={17} /></button>

            <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.1)' }} />

            <button className="btn-coffee" onClick={() => setDonation(true)}>
              <Coffee size={15} /> Support
            </button>
          </nav>
        </div>
      </header>

      {/* ── SHADOW BRIDGE — visually detaches header from body ── */}
      <div className="header-shadow-bridge" />

      {/* ── MAIN ── */}
      <main style={{ height: 'calc(100vh - 68px)', overflowY: 'auto', overflowX: 'hidden' }}>
        <div className="main-container" style={{ paddingTop: 40, paddingBottom: 40 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr 320px', gap: 20, alignItems: 'start' }}>

              {/* ── LEFT — Timer + Stats + Tasks ── */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <Timer onTick={handleTick} onSessionComplete={handleSessionComplete} />

                {/* Flow Analytics ── stats */}
                <div className="glass-card" style={{ gap: 0 }}>
                  {/* Section heading */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                    <div style={{ width: 22, height: 4, background: '#7c3aed', borderRadius: 999 }} />
                    <span style={{ fontSize: 11, fontWeight: 900, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.25em' }}>
                      Flow Analytics
                    </span>
                  </div>

                  {/* Progress */}
                  <div className="card-section" style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        Daily Goal
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 900, color: '#c084fc' }}>{progressPercent}%</span>
                    </div>
                    <div style={{ height: 4, background: '#222', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${progressPercent}%`, background: 'linear-gradient(90deg,#ff0055,#00ccff)', transition: 'width 1s linear', boxShadow: '0 0 10px #ff0055' }} />
                    </div>
                  </div>

                  {/* Stats row */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {[
                      { label: 'Focus Time', value: focusTimeHr, unit: 'hr' },
                      { label: 'Sessions',   value: sessionsCompleted.toString(), unit: '' },
                    ].map(s => (
                      <div key={s.label} className="card-section" style={{ textAlign: 'center', padding: '14px 10px' }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: '#52525b', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 6 }}>
                          {s.label}
                        </div>
                        <div style={{ fontSize: 24, fontWeight: 900, color: '#fff', lineHeight: 1 }}>
                          {s.value}
                          {s.unit && <small style={{ fontSize: 13, color: '#52525b', fontWeight: 500, marginLeft: 4 }}>{s.unit}</small>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Task Manager */}
                <div className="glass-card">
                  <TaskManager />
                </div>
              </div>

              {/* ── CENTER — Ambient Sounds ── */}
              <div style={{ borderLeft: '1px solid rgba(255,0,85,0.3)', paddingLeft: 20 }}>
                <SoundGrid />
              </div>

              {/* ── RIGHT — Radio + Inspiration ── */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20, borderLeft: '1px solid rgba(0,204,255,0.3)', paddingLeft: 20 }}>
                <Radio />

                <div className="glass-card" style={{ padding: 24, gap: 0, border: '1px solid #ff0055', boxShadow: 'inset 0 0 20px rgba(255,0,85,0.1)' }}>
                  <p style={{ fontSize: 12, fontWeight: 900, color: '#00ccff', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: 14 }}>
                    DEVPULSE DIRECTIVE
                  </p>
                  <p style={{ fontStyle: 'italic', fontSize: 14, color: '#fff', lineHeight: 1.7, fontWeight: 500 }}>
                    "Hack the planet. Focus your mind."
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="main-container" style={{ paddingBottom: 24 }}>
          <p style={{ textAlign: 'center', fontSize: 10, color: '#ff0055', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6em', textShadow: '0 0 5px rgba(255,0,85,0.5)' }}>
            DevPulse v4.0.0
          </p>
        </div>
      </main>

      <DonationModal isOpen={isDonationOpen} onClose={() => setDonation(false)} />
    </>
  );
}
