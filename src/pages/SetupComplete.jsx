import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

export default function SetupComplete() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-sans">
      <main className="flex-grow flex flex-col items-center justify-center p-6 sm:p-gutter">
        {/* Success Card */}
        <div className="w-full max-w-lg bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col items-center text-center p-xl md:p-2xl">
          {/* Visual */}
          <div className="relative mb-lg">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl scale-150"></div>
            <div className="relative bg-primary-container text-on-primary-container w-24 h-24 rounded-full flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
            <div className="absolute -top-2 -right-4 bg-tertiary-fixed text-on-tertiary-fixed p-1.5 rounded-lg shadow-sm">
              <span className="material-symbols-outlined text-base">celebration</span>
            </div>
            <div className="absolute -bottom-2 -left-6 bg-secondary-container text-on-secondary-container p-2 rounded-full shadow-sm">
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            </div>
          </div>

          <h1 className="text-h2 font-semibold text-on-surface mb-sm">You're all set!</h1>
          <p className="text-body-lg text-on-surface-variant max-w-xs mb-2xl">
            We'll notify you when important emails arrive.
          </p>

          <div className="flex items-center gap-2 bg-tertiary-fixed-dim/20 text-tertiary px-md py-base rounded-full mb-2xl border border-tertiary/10">
            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            <span className="text-label-md font-medium">Inbox Shield Active</span>
          </div>

          <div className="w-full flex flex-col gap-md">
            <Link to="/" className="w-full py-md px-lg bg-primary text-on-primary rounded-lg text-label-md font-medium transition-all duration-200 hover:opacity-90 active:scale-95 shadow-sm">
              Go to Dashboard
            </Link>
            <Link to="/alert-config" className="w-full py-md px-lg bg-transparent border border-outline text-on-surface-variant rounded-lg text-label-md font-medium transition-all duration-200 hover:bg-surface-container-high active:scale-95">
              View Security Settings
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-xl grid grid-cols-1 md:grid-cols-2 gap-gutter w-full max-w-lg">
          {[
            { icon: 'mail', title: 'Auto-filtering', value: 'Enabled' },
            { icon: 'notifications_active', title: 'Smart Alerts', value: 'Immediate' },
          ].map(({ icon, title, value }) => (
            <div key={icon} className="bg-surface-container-low border border-outline-variant p-lg rounded-xl flex items-center gap-md">
              <div className="bg-primary/5 p-base rounded-lg">
                <span className="material-symbols-outlined text-primary">{icon}</span>
              </div>
              <div className="text-left">
                <p className="text-label-sm font-semibold text-on-surface">{title}</p>
                <p className="text-body-sm text-on-surface-variant">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />

      {/* Background blobs */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 opacity-40 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-tertiary-fixed-dim/10 rounded-full blur-[100px]"></div>
      </div>
    </div>
  )
}
