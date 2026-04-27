import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'

export default function Register() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleSendOtp = () => { if (email) setStep(2) }
  const handleVerifyOtp = () => { if (otp) setStep(3) }
  const handleSubmit = (e) => {
    e.preventDefault()
    if (password && confirmPassword) navigate('/add-mail')
  }

  return (
    <div className="min-h-screen flex flex-col font-sans text-on-background" style={{ backgroundColor: '#FCFCFD' }}>
      <header className="border-b border-slate-200 shadow-sm">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-bold tracking-tight text-blue-700">InboxGuardian</div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Support</a>
            <Link to="/login" className="text-sm font-semibold text-blue-700 transition-all active:scale-[0.98]">Sign In</Link>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center px-6 py-12 md:py-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-h2 font-semibold text-on-background mb-2">Secure your inbox</h1>
            <p className="text-body-md text-on-secondary-container">Start your 14-day free trial. No credit card required.</p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 shadow-sm">
            <div className="space-y-6">
              {/* Step 1: Email */}
              <div className="space-y-2">
                <label className="text-label-md font-medium text-on-surface block">Email Address</label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="flex-grow px-4 py-3 bg-surface border border-outline-variant rounded-lg text-body-md focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200"
                  />
                  <button onClick={handleSendOtp} className="px-4 py-3 bg-secondary-container text-on-secondary-fixed-variant text-label-md font-medium rounded-lg hover:bg-secondary-fixed transition-colors">
                    Send OTP
                  </button>
                </div>
              </div>

              {/* Step 2: OTP */}
              <div className={`space-y-2 transition-opacity duration-300 ${step < 2 ? 'opacity-50 pointer-events-none' : ''}`}>
                <label className="text-label-md font-medium text-on-surface block">Verification Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    disabled={step < 2}
                    placeholder="123456"
                    className="flex-grow px-4 py-3 bg-surface-container-low border border-outline-variant rounded-lg text-body-md outline-none"
                  />
                  <button onClick={handleVerifyOtp} disabled={step < 2} className="px-4 py-3 bg-primary text-on-primary text-label-md font-medium rounded-lg hover:bg-primary-container transition-colors disabled:opacity-50">
                    Verify OTP
                  </button>
                </div>
              </div>

              {/* Step 3: Passwords */}
              <div className={`space-y-4 transition-opacity duration-300 ${step < 3 ? 'opacity-50 pointer-events-none' : ''}`}>
                <div className="space-y-2">
                  <label className="text-label-md font-medium text-on-surface block">Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={step < 3} placeholder="••••••••"
                    className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-lg text-body-md outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-label-md font-medium text-on-surface block">Confirm Password</label>
                  <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={step < 3} placeholder="••••••••"
                    className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-lg text-body-md outline-none" />
                </div>
              </div>

              <button onClick={handleSubmit} disabled={step < 3}
                className={`w-full py-3 px-4 bg-primary text-on-primary text-label-md font-medium rounded-lg active:scale-[0.98] transition-all duration-200 shadow-sm ${step < 3 ? 'opacity-50 pointer-events-none' : 'hover:bg-primary-container'}`}>
                Create Account
              </button>
            </div>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-surface-container-lowest text-on-secondary-container text-label-sm font-semibold">OR CONTINUE WITH</span>
              </div>
            </div>

            <Link to="/add-mail" className="w-full py-3 px-4 flex items-center justify-center gap-3 bg-surface-container-lowest border border-outline-variant text-on-surface text-label-md font-medium rounded-lg hover:bg-surface-container-low active:scale-[0.98] transition-all duration-200 block text-center">
              Continue with Google
            </Link>
          </div>

          <p className="text-center mt-8 text-body-sm text-on-secondary-container">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-semibold hover:underline underline-offset-4">Sign in</Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
