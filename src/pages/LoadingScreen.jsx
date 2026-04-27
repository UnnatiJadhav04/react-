import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const STEPS = [
  { label: 'Authenticating secure link', done: true },
  { label: 'Mapping folder structure', active: true },
  { label: 'Finalizing security layer', pending: true },
]

export default function LoadingScreen() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState(65)
  const [stepIndex, setStepIndex] = useState(1)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(() => navigate('/setup-complete'), 400)
          return 100
        }
        return p + 5
      })
    }, 300)
    return () => clearInterval(interval)
  }, [navigate])

  useEffect(() => {
    if (progress >= 85) setStepIndex(2)
  }, [progress])

  return (
    <div className="bg-background font-sans text-on-background min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <main className="w-full max-w-xl px-6 flex flex-col items-center text-center">
        {/* Brand */}
        <div className="mb-12 flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
          </div>
          <span className="text-h3 font-semibold tracking-tighter text-on-background">InboxGuardian</span>
        </div>

        {/* Illustration */}
        <div className="relative w-full max-w-xs mb-10 aspect-square flex items-center justify-center">
          <div className="absolute inset-0 bg-primary-container/10 blur-[80px] rounded-full scale-150"></div>
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            <div className="relative w-48 h-48 bg-surface-container-lowest border border-outline-variant rounded-3xl shadow-sm flex items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: '64px' }}>inbox</span>
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-primary/20 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-white border border-outline-variant rounded-xl shadow-md flex items-center justify-center">
                <span className="material-symbols-outlined text-tertiary text-2xl">shield</span>
              </div>
              <div className="absolute -bottom-2 -left-6 w-20 h-10 bg-white border border-outline-variant rounded-lg shadow-md flex items-center justify-center px-2 gap-2">
                <div className="w-2 h-2 rounded-full bg-error animate-pulse"></div>
                <span className="text-label-sm text-on-surface-variant">Scanning...</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-2">
            <h1 className="text-h3 font-semibold text-on-background">Connecting your inbox...</h1>
            <p className="text-body-md text-on-surface-variant">Analyzing recent emails for potential threats.</p>
          </div>

          <div className="relative w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
            <div className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>

          <div className="flex flex-col gap-3 pt-4">
            {STEPS.map((step, i) => (
              <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-all duration-300
                ${i < stepIndex ? 'bg-white/50 border-outline-variant/50' :
                  i === stepIndex ? 'bg-surface-container-low border-primary/20' : 'opacity-40 border-transparent'}`}>
                {i < stepIndex ? (
                  <span className="material-symbols-outlined text-tertiary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                ) : i === stepIndex ? (
                  <div className="w-5 h-5 flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : (
                  <span className="material-symbols-outlined text-outline text-xl">circle</span>
                )}
                <span className={`text-label-md font-medium ${i === stepIndex ? 'text-primary font-semibold' : 'text-on-background'}`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 w-full py-8 text-center">
        <p className="text-label-sm text-outline">
          Wait time: less than 10 seconds. We're setting up your encrypted sandbox.
        </p>
      </footer>
    </div>
  )
}
