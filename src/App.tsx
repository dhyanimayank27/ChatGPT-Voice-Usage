import { useState, useEffect, useRef } from 'react'

// ── Icons ──────────────────────────────────────────────────────────────────

function MicIcon({ size = 24, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="9" y="2" width="6" height="12" rx="3" fill={color} />
      <path d="M5 11a7 7 0 0 0 14 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="12" y1="18" x2="12" y2="22" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="8" y1="22" x2="16" y2="22" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M5 12l5 5L20 7" stroke="#10A37F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function GPTLogo() {
  return (
    <div style={{ width: 32, height: 32, borderRadius: 8, background: '#10A37F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="18" height="18" viewBox="0 0 41 41" fill="white">
        <path d="M37.532 16.87a9.963 9.963 0 0 0-.856-8.184 10.078 10.078 0 0 0-10.855-4.835 9.964 9.964 0 0 0-6.269-3.369 10.079 10.079 0 0 0-10.484 4.964 9.967 9.967 0 0 0-6.317 4.814 10.08 10.08 0 0 0 1.243 11.126 9.965 9.965 0 0 0 .856 8.185 10.079 10.079 0 0 0 10.855 4.835 9.965 9.965 0 0 0 6.269 3.369 10.079 10.079 0 0 0 10.485-4.965 9.967 9.967 0 0 0 6.317-4.814 10.079 10.079 0 0 0-1.244-11.126zm-15.089 22.458a7.465 7.465 0 0 1-4.789-1.722l.236-.134 7.957-4.596a.792.792 0 0 0 .4-.689V19.01l3.366 1.944a.07.07 0 0 1 .038.053v9.298a7.505 7.505 0 0 1-7.208 6.023zM6.967 28.016a7.464 7.464 0 0 1-.894-5.023l.236.142 7.956 4.596a.792.792 0 0 0 .794 0l9.712-5.61v3.888a.07.07 0 0 1-.028.061L16.77 30.657a7.504 7.504 0 0 1-9.803-2.641zm-1.9-16.876a7.464 7.464 0 0 1 3.897-3.281v9.534a.788.788 0 0 0 .397.689l9.71 5.609-3.367 1.944a.07.07 0 0 1-.067.007L7.629 21.043a7.504 7.504 0 0 1-2.562-9.903zm23.67 6.43l-9.713-5.61 3.367-1.943a.07.07 0 0 1 .067-.007 7.499 7.499 0 0 1 7.971 12.239l-.002-.018-7.956-4.596a.788.788 0 0 0-.794 0L12.945 23.44v-3.888a.07.07 0 0 1 .028-.061l7.974-4.607a7.504 7.504 0 0 1 7.79 3.686z" />
      </svg>
    </div>
  )
}

// ── Waveform animation ────────────────────────────────────────────────────

function Waveform({ active }: { active: boolean }) {
  const bars = [0.4, 0.7, 1, 0.85, 0.6, 0.9, 0.5, 0.75, 1, 0.65, 0.8, 0.45, 0.7, 0.95, 0.55]
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 3, height: 48 }}>
      {bars.map((h, i) => (
        <div
          key={i}
          style={{
            width: 3,
            height: active ? `${h * 100}%` : '20%',
            background: '#10A37F',
            borderRadius: 4,
            transition: `height ${0.3 + i * 0.04}s ease-in-out`,
            animationName: active ? 'wave' : 'none',
            animationDuration: `${0.8 + i * 0.07}s`,
            animationTimingFunction: 'ease-in-out',
            animationDelay: `${i * 0.05}s`,
            animationIterationCount: 'infinite',
            animationDirection: 'alternate',
          }}
        />
      ))}
      <style>{`
        @keyframes wave {
          from { transform: scaleY(0.3); }
          to { transform: scaleY(1); }
        }
      `}</style>
    </div>
  )
}

// ── Screen 1: Existing Chat ──────────────────────────────────────────────

function Screen1({ onTryVoice }: { onTryVoice: () => void }) {
  const messages = [
    { role: 'user', text: 'Hey, I need help with my resume. I am applying for a senior product manager role at a tech startup.' },
    { role: 'assistant', text: "I'd be happy to help you craft a strong resume for that PM role. Could you share your current experience and what makes you stand out?" },
    { role: 'user', text: 'Haan, so maine 5 saal ka experience hai product mein, mostly fintech mein. Lekin ab main SaaS mein move karna chahta hoon. Mera concern yeh hai ki...' },
  ]

  const [typed, setTyped] = useState('Yaar, main yeh samajhna chahta hoon ki kaise main apna')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff' }}>
      {/* Header */}
      <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <GPTLogo />
        <div>
          <div style={{ fontWeight: 600, fontSize: 15, color: '#111' }}>ChatGPT</div>
          <div style={{ fontSize: 11, color: '#8e8ea0' }}>GPT-4o</div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 0' }}>
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: 16 }}>
            {m.role === 'user' ? (
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{
                  background: '#f4f4f4',
                  borderRadius: '18px 18px 4px 18px',
                  padding: '10px 14px',
                  maxWidth: '82%',
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: '#111',
                }}>
                  {m.text}
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: '#10A37F', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                  <svg width="14" height="14" viewBox="0 0 41 41" fill="white"><path d="M37.532 16.87a9.963 9.963 0 0 0-.856-8.184 10.078 10.078 0 0 0-10.855-4.835 9.964 9.964 0 0 0-6.269-3.369 10.079 10.079 0 0 0-10.484 4.964 9.967 9.967 0 0 0-6.317 4.814 10.08 10.08 0 0 0 1.243 11.126 9.965 9.965 0 0 0 .856 8.185 10.079 10.079 0 0 0 10.855 4.835 9.965 9.965 0 0 0 6.269 3.369 10.079 10.079 0 0 0 10.485-4.965 9.967 9.967 0 0 0 6.317-4.814 10.079 10.079 0 0 0-1.244-11.126z" /></svg>
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.6, color: '#111', paddingTop: 4 }}>
                  {m.text}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Contextual voice nudge */}
        <div style={{
          margin: '4px 0 12px',
          background: '#f0faf6',
          border: '1px solid #c3e8d8',
          borderRadius: 12,
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
            <div style={{ color: '#10A37F', flexShrink: 0 }}>
              <MicIcon size={16} color="#10A37F" />
            </div>
            <span style={{ fontSize: 12.5, color: '#0d8a6b', fontWeight: 500, lineHeight: 1.4 }}>
              Long message? Try asking by voice.
            </span>
          </div>
          <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
            <button
              onClick={onTryVoice}
              style={{
                background: '#10A37F',
                color: '#fff',
                border: 'none',
                borderRadius: 20,
                padding: '5px 11px',
                fontSize: 11.5,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Try Voice
            </button>
            <button
              style={{
                background: 'transparent',
                color: '#8e8ea0',
                border: '1px solid #d9d9e3',
                borderRadius: 20,
                padding: '5px 11px',
                fontSize: 11.5,
                fontWeight: 500,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Continue typing
            </button>
          </div>
        </div>
      </div>

      {/* Composer */}
      <div style={{ padding: '10px 12px 24px', borderTop: '1px solid #f0f0f0' }}>
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 8,
          background: '#f9f9f9',
          border: '1px solid #e5e5e5',
          borderRadius: 24,
          padding: '10px 10px 10px 16px',
        }}>
          <button style={{ color: '#8e8ea0', background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}>
            <PlusIcon />
          </button>
          <textarea
            value={typed}
            onChange={e => setTyped(e.target.value)}
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              resize: 'none',
              fontSize: 14,
              lineHeight: 1.5,
              color: '#111',
              outline: 'none',
              fontFamily: 'inherit',
              maxHeight: 80,
              minHeight: 20,
            }}
            rows={2}
          />
          <button style={{ color: '#8e8ea0', background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex' }}>
            <MicIcon size={18} color="#8e8ea0" />
          </button>
          <button style={{
            background: '#111',
            border: 'none',
            borderRadius: 50,
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#fff',
            flexShrink: 0,
          }}>
            <SendIcon />
          </button>
        </div>
        <p style={{ fontSize: 11, color: '#c5c5c5', textAlign: 'center', margin: '8px 0 0' }}>
          ChatGPT can make mistakes. Consider checking important info.
        </p>
      </div>
    </div>
  )
}

// ── Screen 2: Voice Discovery Bottom Sheet ───────────────────────────────

function Screen2({ onTryVoice, onNotNow }: { onTryVoice: () => void; onNotNow: () => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff', position: 'relative' }}>
      {/* Blurred chat background */}
      <div style={{ flex: 1, padding: '16px 16px 0', filter: 'blur(1px)', opacity: 0.4 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <GPTLogo />
          <div style={{ fontWeight: 600, fontSize: 15 }}>ChatGPT</div>
        </div>
        <div style={{ background: '#f4f4f4', borderRadius: 18, padding: '10px 14px', marginBottom: 12, fontSize: 13, color: '#111', maxWidth: '80%', marginLeft: 'auto' }}>
          Yaar, main yeh samajhna chahta hoon ki kaise main apna...
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: '#10A37F' }} />
          <div style={{ background: '#f9f9f9', borderRadius: 18, padding: '10px 14px', fontSize: 13, color: '#111', maxWidth: '70%' }}>
            I'd be happy to help...
          </div>
        </div>
      </div>

      {/* Overlay scrim */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.5) 100%)',
      }} />

      {/* Bottom sheet */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        background: '#fff',
        borderRadius: '24px 24px 0 0',
        padding: '28px 24px 40px',
        boxShadow: '0 -4px 32px rgba(0,0,0,0.12)',
      }}>
        {/* Handle */}
        <div style={{ width: 36, height: 4, background: '#e0e0e0', borderRadius: 2, margin: '0 auto 24px' }} />

        {/* Mic illustration */}
        <div style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          background: '#f0faf6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 18,
        }}>
          <MicIcon size={26} color="#10A37F" />
        </div>

        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111', margin: '0 0 8px', lineHeight: 1.3 }}>
          Prefer speaking?
        </h2>
        <p style={{ fontSize: 14, color: '#444', margin: '0 0 6px', lineHeight: 1.6 }}>
          Ask ChatGPT by voice in the language you naturally use.
        </p>
        <p style={{ fontSize: 13, color: '#8e8ea0', margin: '0 0 28px', lineHeight: 1.5 }}>
          Speak naturally in English, Hindi or your preferred language.
        </p>

        <button
          onClick={onTryVoice}
          style={{
            width: '100%',
            background: '#10A37F',
            color: '#fff',
            border: 'none',
            borderRadius: 14,
            padding: '15px 0',
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'inherit',
            marginBottom: 10,
          }}
        >
          Try Voice
        </button>
        <button
          onClick={onNotNow}
          style={{
            width: '100%',
            background: 'transparent',
            color: '#8e8ea0',
            border: '1px solid #e5e5e5',
            borderRadius: 14,
            padding: '14px 0',
            fontSize: 15,
            fontWeight: 500,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          Not now
        </button>
      </div>
    </div>
  )
}

// ── Screen 3: First Voice Experience ────────────────────────────────────

function Screen3({ onStart }: { onStart: () => void }) {
  const benefits = ['Speak naturally', 'Use your preferred language', 'See what ChatGPT hears']

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff' }}>
      {/* Header */}
      <div style={{ padding: '16px 16px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <GPTLogo />
        <span style={{ fontWeight: 600, fontSize: 15, color: '#111' }}>ChatGPT</span>
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 28px', textAlign: 'center' }}>
        {/* Large mic */}
        <div style={{
          width: 100,
          height: 100,
          borderRadius: 28,
          background: 'linear-gradient(135deg, #f0faf6 0%, #dcf2ea 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 32,
          position: 'relative',
        }}>
          {/* Ripple rings */}
          <div style={{
            position: 'absolute',
            width: 130,
            height: 130,
            borderRadius: '50%',
            border: '1px solid rgba(16,163,127,0.15)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
          }} />
          <div style={{
            position: 'absolute',
            width: 160,
            height: 160,
            borderRadius: '50%',
            border: '1px solid rgba(16,163,127,0.08)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
          }} />
          <MicIcon size={44} color="#10A37F" />
        </div>

        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#111', margin: '0 0 12px', lineHeight: 1.3 }}>
          Talk naturally with ChatGPT
        </h1>
        <p style={{ fontSize: 14.5, color: '#555', margin: '0 0 32px', lineHeight: 1.7 }}>
          Speak in the language you are most comfortable using. You can mix languages naturally.
        </p>

        {/* Benefits */}
        <div style={{ width: '100%', background: '#f9f9f9', borderRadius: 16, padding: '16px 20px', marginBottom: 36 }}>
          {benefits.map((b, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: i < benefits.length - 1 ? '1px solid #efefef' : 'none' }}>
              <div style={{
                width: 20,
                height: 20,
                borderRadius: '50%',
                background: '#e6f7f2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <CheckIcon />
              </div>
              <span style={{ fontSize: 13.5, color: '#222', fontWeight: 500 }}>{b}</span>
            </div>
          ))}
        </div>

        <button
          onClick={onStart}
          style={{
            width: '100%',
            background: '#10A37F',
            color: '#fff',
            border: 'none',
            borderRadius: 14,
            padding: '15px 0',
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'inherit',
            marginBottom: 14,
          }}
        >
          Start speaking
        </button>
        <p style={{ fontSize: 12.5, color: '#aaa', margin: 0 }}>
          You can switch back to typing anytime.
        </p>
      </div>
    </div>
  )
}

// ── Screen 4: Active Voice ───────────────────────────────────────────────

function Screen4({ onBack }: { onBack: () => void }) {
  const [active, setActive] = useState(true)

  useEffect(() => {
    const t = setInterval(() => setActive(v => !v), 1800)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff' }}>
      {/* Header */}
      <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <GPTLogo />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 15, color: '#111' }}>ChatGPT</div>
          <div style={{ fontSize: 11, color: '#10A37F', fontWeight: 500 }}>Voice mode</div>
        </div>
      </div>

      {/* Response */}
      <div style={{ padding: '16px 16px 0', overflowY: 'auto' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: '#10A37F', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
            <svg width="14" height="14" viewBox="0 0 41 41" fill="white"><path d="M37.532 16.87a9.963 9.963 0 0 0-.856-8.184 10.078 10.078 0 0 0-10.855-4.835 9.964 9.964 0 0 0-6.269-3.369 10.079 10.079 0 0 0-10.484 4.964 9.967 9.967 0 0 0-6.317 4.814 10.08 10.08 0 0 0 1.243 11.126 9.965 9.965 0 0 0 .856 8.185 10.079 10.079 0 0 0 10.855 4.835 9.965 9.965 0 0 0 6.269 3.369 10.079 10.079 0 0 0 10.485-4.965 9.967 9.967 0 0 0 6.317-4.814 10.079 10.079 0 0 0-1.244-11.126z" /></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, lineHeight: 1.65, color: '#111' }}>
              Great question! For interview prep, I'd suggest starting with these key areas:
            </div>
            <div style={{ marginTop: 10 }}>
              {["Research the company's product strategy and recent news", "Prepare STAR-format stories from your fintech experience", "Practice explaining product metrics and decisions clearly"].map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <span style={{ color: '#10A37F', fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{i + 1}.</span>
                  <span style={{ fontSize: 13.5, color: '#333', lineHeight: 1.55 }}>{t}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 13.5, color: '#333', lineHeight: 1.65, marginTop: 8 }}>
              Would you like me to go deeper on any of these?
            </div>
          </div>
        </div>
      </div>

      {/* Listening area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '16px 24px' }}>
        {/* Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20 }}>
          <div style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#10A37F',
            animation: 'pulse 1.2s ease-in-out infinite',
          }} />
          <span style={{ fontSize: 13, color: '#10A37F', fontWeight: 600 }}>Listening...</span>
          <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
        </div>

        {/* Waveform */}
        <div style={{
          width: '100%',
          background: '#f9f9f9',
          borderRadius: 20,
          padding: '18px 20px',
          marginBottom: 16,
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
            <Waveform active={active} />
          </div>

          {/* Live transcription */}
          <div style={{ fontSize: 15, fontWeight: 500, color: '#111', lineHeight: 1.5, textAlign: 'center', marginBottom: 10 }}>
            "Can you help me prepare for my interview?"
          </div>

          {/* Language label */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              background: '#e6f7f2',
              borderRadius: 20,
              padding: '4px 10px',
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10A37F' }} />
              <span style={{ fontSize: 11.5, color: '#0d8a6b', fontWeight: 600 }}>English + Hindi</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ padding: '0 20px 36px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          {/* Type instead */}
          <button
            onClick={onBack}
            style={{
              flex: 1,
              background: 'transparent',
              color: '#555',
              border: '1px solid #e5e5e5',
              borderRadius: 12,
              padding: '12px 0',
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Type instead
          </button>

          {/* Mic button */}
          <button style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: '#10A37F',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
            boxShadow: '0 0 0 6px rgba(16,163,127,0.12)',
          }}>
            <MicIcon size={22} color="#fff" />
          </button>

          {/* End */}
          <button style={{
            flex: 1,
            background: '#fff0f0',
            color: '#e03c3c',
            border: '1px solid #ffd5d5',
            borderRadius: 12,
            padding: '12px 0',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}>
            End
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Navigation dots ───────────────────────────────────────────────────────

function NavDots({ current, total, onClick }: { current: number; total: number; onClick: (i: number) => void }) {
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onClick(i)}
          style={{
            width: i === current ? 20 : 7,
            height: 7,
            borderRadius: 4,
            background: i === current ? '#10A37F' : '#d0d0d0',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            transition: 'all 0.25s ease',
          }}
        />
      ))}
    </div>
  )
}

// ── Screen label ─────────────────────────────────────────────────────────

const labels = [
  'Screen 1 — Existing Chat',
  'Screen 2 — Voice Discovery',
  'Screen 3 — First Voice Experience',
  'Screen 4 — Active Voice',
]

// ── Root App ──────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState(0)

  const go = (n: number) => setScreen(n)

  const renderScreen = () => {
    switch (screen) {
      case 0: return <Screen1 onTryVoice={() => go(1)} />
      case 1: return <Screen2 onTryVoice={() => go(2)} onNotNow={() => go(0)} />
      case 2: return <Screen3 onStart={() => go(3)} />
      case 3: return <Screen4 onBack={() => go(0)} />
      default: return null
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f0f0f0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 16px',
      fontFamily: "'Inter', -apple-system, sans-serif",
    }}>
      {/* Case study header */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#10A37F', borderRadius: 20, padding: '5px 14px', marginBottom: 10 }}>
          <MicIcon size={13} color="#fff" />
          <span style={{ fontSize: 11.5, color: '#fff', fontWeight: 600, letterSpacing: '0.04em' }}>PRODUCT PROTOTYPE</span>
        </div>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111', margin: '0 0 4px', lineHeight: 1.3 }}>
          ChatGPT Voice — Voice at the Right Moment
        </h1>
        <p style={{ fontSize: 13, color: '#777', margin: 0 }}>
          Increasing Voice usage among Indian multilingual users
        </p>
      </div>

      {/* Phone frame */}
      <div style={{
        width: 390,
        height: 844,
        borderRadius: 48,
        background: '#fff',
        boxShadow: '0 24px 64px rgba(0,0,0,0.18), 0 0 0 10px #222, 0 0 0 12px #444',
        overflow: 'hidden',
        position: 'relative',
        flexShrink: 0,
      }}>
        {/* Status bar */}
        <div style={{
          height: 44,
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 28px',
          position: 'relative',
          zIndex: 10,
          borderBottom: screen === 1 ? 'none' : 'none',
        }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#111' }}>9:41</span>
          <div style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 120,
            height: 30,
            background: '#111',
            borderRadius: '0 0 20px 20px',
          }} />
          <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 1.5, alignItems: 'flex-end' }}>
              {[5, 8, 11, 14].map((h, i) => (
                <div key={i} style={{ width: 3, height: h, background: '#111', borderRadius: 1 }} />
              ))}
            </div>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="#111">
              <path d="M8 3.5C9.8 3.5 11.4 4.2 12.6 5.4L14 4C12.4 2.4 10.3 1.5 8 1.5S3.6 2.4 2 4L3.4 5.4C4.6 4.2 6.2 3.5 8 3.5Z" />
              <path d="M8 6.5C9 6.5 9.9 6.9 10.6 7.6L12 6.2C10.9 5.1 9.5 4.5 8 4.5S5.1 5.1 4 6.2L5.4 7.6C6.1 6.9 7 6.5 8 6.5Z" />
              <circle cx="8" cy="10" r="1.5" />
            </svg>
            <div style={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <div style={{ width: 22, height: 11, border: '1.5px solid #111', borderRadius: 2.5, display: 'flex', alignItems: 'center', padding: '1.5px' }}>
                <div style={{ width: '75%', height: '100%', background: '#111', borderRadius: 1 }} />
              </div>
              <div style={{ width: 2, height: 5, background: '#111', borderRadius: 1 }} />
            </div>
          </div>
        </div>

        {/* Screen content */}
        <div style={{ height: 800, overflow: 'hidden' }}>
          {renderScreen()}
        </div>
      </div>

      {/* Navigation */}
      <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <NavDots current={screen} total={4} onClick={go} />
        <p style={{ fontSize: 12, color: '#999', margin: 0, fontWeight: 500 }}>{labels[screen]}</p>
      </div>

      {/* Flow map */}
      <div style={{
        marginTop: 20,
        background: '#fff',
        borderRadius: 16,
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        flexWrap: 'wrap',
        justifyContent: 'center',
        maxWidth: 480,
      }}>
        {['Chat', 'Try Voice →', 'Discovery', 'Try Voice →', 'Onboarding', 'Start speaking →', 'Active Voice'].map((item, i) => {
          const isArrow = item.includes('→')
          const screenIdx = [0, null, 1, null, 2, null, 3][i]
          return (
            <span
              key={i}
              onClick={screenIdx !== null ? () => go(screenIdx as number) : undefined}
              style={{
                fontSize: 11.5,
                fontWeight: isArrow ? 400 : 600,
                color: isArrow ? '#aaa' : (screenIdx === screen ? '#10A37F' : '#444'),
                cursor: screenIdx !== null ? 'pointer' : 'default',
                padding: isArrow ? '0 2px' : '3px 8px',
                background: screenIdx === screen ? '#f0faf6' : 'transparent',
                borderRadius: 6,
              }}
            >
              {item}
            </span>
          )
        })}
      </div>
    </div>
  )
}
