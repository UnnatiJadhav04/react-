import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function AddPassKey() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [passKey, setPassKey] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [verified, setVerified] = useState(false)

  const handleVerify = () => {
    setVerifying(true)
    setTimeout(() => { setVerifying(false); setVerified(true) }, 1500)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/loading')
  }

  return (
    <div className="font-sans text-on-surface antialiased min-h-screen" style={{ backgroundColor: '#faf8ff', backgroundImage: 'radial-gradient(at 0% 0%, rgba(29, 78, 216, 0.03) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(29, 78, 216, 0.05) 0px, transparent 50%)' }}>
      <div className="flex min-h-screen items-center justify-center p-md md:p-2xl">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Left Sidebar */}
          <div className="hidden lg:flex lg:col-span-4 flex-col space-y-xl sticky top-xl">
            <div className="flex items-center space-x-sm">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>shield_lock</span>
              </div>
              <span className="text-h3 font-semibold text-primary tracking-tight">InboxGuardian</span>
            </div>
            <div className="space-y-lg">
              <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-lg border border-outline-variant bg-gradient-to-br from-primary-fixed to-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-8xl" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
              </div>
              <div className="space-y-md">
                <h3 className="text-h3 font-semibold text-on-surface">Step 2 of 3</h3>
                <p className="text-body-sm text-on-surface-variant">Configure your outgoing mail server to allow InboxGuardian to route secure alerts.</p>
                <div className="flex gap-xs">
                  <div className="h-1.5 w-8 rounded-full bg-primary"></div>
                  <div className="h-1.5 w-12 rounded-full bg-primary"></div>
                  <div className="h-1.5 w-8 rounded-full bg-surface-container-highest"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden">
            <div className="p-lg md:p-xl space-y-xl">
              <header className="space-y-xs">
                <h1 className="text-h2 font-semibold text-on-surface">Configure SMTP Relay</h1>
                <p className="text-body-md text-on-surface-variant">Securely connect your email server to enable instant alerts.</p>
              </header>

              <form onSubmit={handleSubmit} className="space-y-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                  <div className="space-y-xs">
                    <label className="text-label-sm text-on-surface-variant font-semibold">Username</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">alternate_email</span>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="admin@workspace.com"
                        className="w-full pl-10 pr-md py-sm rounded-lg border border-outline-variant bg-surface-bright focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-body-md"
                      />
                    </div>
                  </div>
                  <div className="space-y-xs">
                    <label className="text-label-sm text-on-surface-variant font-semibold">SMTP_PASS_KEY</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">key</span>
                      <input
                        type="password"
                        value={passKey}
                        onChange={(e) => setPassKey(e.target.value)}
                        placeholder="••••••••••••••••"
                        className="w-full pl-10 pr-md py-sm rounded-lg border border-outline-variant bg-surface-bright focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-body-md"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-low border border-outline-variant/50 rounded-lg p-lg flex gap-md">
                  <span className="material-symbols-outlined text-primary flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
                  <div className="space-y-xs">
                    <h4 className="text-label-md font-medium text-on-surface">Security Note</h4>
                    <p className="text-body-sm text-on-surface-variant leading-relaxed">
                      For maximum security, we require all relayed accounts to have <strong>2FA enabled</strong>. If using Gmail or Outlook, use a dedicated <strong>App Password</strong> instead of your primary account password.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-md pt-md">
                  <button
                    type="button"
                    onClick={handleVerify}
                    className={`flex items-center justify-center gap-xs px-lg py-sm rounded-lg border text-label-md font-medium transition-all active:scale-95 ${verified ? 'border-tertiary text-tertiary bg-tertiary-fixed/20' : 'border-outline text-on-surface hover:bg-surface-container-high'}`}
                  >
                    <span className="material-symbols-outlined text-xl">{verified ? 'check_circle' : verifying ? 'sync' : 'sync'}</span>
                    {verified ? 'Connection Verified!' : verifying ? 'Verifying...' : 'Verify Connection'}
                  </button>

                  <div className="flex flex-col items-end gap-md">
                    <div className="flex items-center space-x-sm">
                      <input
                        type="checkbox"
                        id="terms"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary/20"
                      />
                      <label htmlFor="terms" className="text-label-md text-on-surface-variant">
                        I agree to the <Link to="/" className="text-primary hover:underline">Terms and Conditions</Link>
                      </label>
                    </div>
                    <div className="flex gap-sm">
                      <Link to="/alert-config" className="px-lg py-sm rounded-lg text-secondary text-label-md font-medium hover:bg-surface-container-high transition-all">
                        Skip for now
                      </Link>
                      <button
                        type="submit"
                        className="px-xl py-sm rounded-lg bg-primary text-white text-label-md font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-95 transition-all"
                      >
                        Finish Setup
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            <div className="bg-surface-container border-t border-outline-variant px-lg py-sm flex justify-center items-center gap-xs">
              <span className="text-label-sm text-on-surface-variant">Having trouble?</span>
              <a href="#" className="text-label-sm text-primary hover:underline flex items-center">
                View SMTP Guide
                <span className="material-symbols-outlined text-base ml-xs">open_in_new</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
