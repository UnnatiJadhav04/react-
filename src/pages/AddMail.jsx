import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const initialEmails = [
  { id: 1, email: 'personal.account@gmail.com', label: 'Added just now', icon: 'person', color: 'bg-secondary-fixed text-on-secondary-container' },
  { id: 2, email: 'alex.smith@corporation.io', label: 'Verified', icon: 'work', color: 'bg-tertiary-fixed text-on-tertiary-fixed-variant' },
]

export default function AddMail() {
  const navigate = useNavigate()
  const [emails, setEmails] = useState(initialEmails)
  const [input, setInput] = useState('')

  const handleAdd = () => {
    if (input.trim()) {
      setEmails([...emails, { id: Date.now(), email: input.trim(), label: 'Just added', icon: 'alternate_email', color: 'bg-primary-fixed text-primary' }])
      setInput('')
    }
  }

  const handleDelete = (id) => setEmails(emails.filter(e => e.id !== id))

  return (
    <div className="font-sans text-on-background selection:bg-primary-fixed selection:text-on-primary-fixed" style={{ backgroundColor: '#FCFCFD' }}>
      <header className="bg-white border-b border-slate-200 shadow-sm flex justify-between items-center w-full px-6 h-16 fixed top-0 z-50">
        <div className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <span className="material-symbols-outlined text-blue-700">shield</span>
          InboxGuardian
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-100 transition-colors rounded-full">
            <span className="material-symbols-outlined">help_outline</span>
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-100 transition-colors rounded-full">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center">
            <span className="material-symbols-outlined text-slate-400 text-base">person</span>
          </div>
        </div>
      </header>

      <main className="pt-24 min-h-screen flex flex-col items-center px-gutter">
        <div className="w-full max-w-2xl">
          <div className="mb-xl text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-fixed mb-md">
              <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>alternate_email</span>
            </div>
            <h1 className="text-h2 font-semibold text-on-surface mb-xs">Which emails should we monitor?</h1>
            <p className="text-body-lg text-secondary">Add the email addresses you want to receive alerts for.</p>
          </div>

          <div className="space-y-md">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm">
              <div className="flex flex-col gap-sm">
                <label className="text-label-sm font-semibold text-on-surface-variant uppercase tracking-wider">Email Address</label>
                <div className="flex gap-md">
                  <div className="relative flex-grow">
                    <span className="absolute left-md top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">mail</span>
                    <input
                      type="email"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                      placeholder="e.g. alex@company.com"
                      className="w-full pl-11 pr-md py-3 bg-surface-bright border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container focus:border-primary transition-all outline-none text-body-md"
                    />
                  </div>
                  <button onClick={handleAdd} className="bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-label-md font-medium px-lg py-3 rounded-lg transition-transform active:scale-95 flex items-center gap-xs shadow-md">
                    <span className="material-symbols-outlined text-lg">add</span>
                    Add
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-sm">
              <h3 className="text-label-sm font-semibold text-on-surface-variant uppercase tracking-wider px-xs">Monitoring List ({emails.length})</h3>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl divide-y divide-outline-variant overflow-hidden">
                {emails.map((e) => (
                  <div key={e.id} className="flex items-center justify-between p-md hover:bg-surface-container-low transition-colors group">
                    <div className="flex items-center gap-md">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${e.color}`}>
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{e.icon}</span>
                      </div>
                      <div>
                        <p className="text-label-md font-medium text-on-surface">{e.email}</p>
                        <p className="text-body-sm text-secondary">{e.label}</p>
                      </div>
                    </div>
                    <button onClick={() => handleDelete(e.id)} className="p-2 text-outline hover:text-error hover:bg-error-container rounded-lg transition-all opacity-0 group-hover:opacity-100">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-lg flex flex-col sm:flex-row items-center justify-between gap-md border-t border-outline-variant pt-xl">
            <div className="flex items-center gap-sm text-secondary">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
              <span className="text-body-sm">Your data is encrypted end-to-end</span>
            </div>
            <div className="flex gap-md w-full sm:w-auto">
              <Link to="/add-keywords" className="flex-1 sm:flex-none px-xl py-3 border border-outline-variant text-label-md font-medium text-on-surface-variant rounded-lg hover:bg-surface-container-high transition-colors text-center">
                Skip for now
              </Link>
              <Link to="/add-keywords" className="flex-1 sm:flex-none px-2xl py-3 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-label-md font-medium rounded-lg transition-all shadow-lg active:scale-95 flex items-center justify-center gap-sm">
                Continue
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>

        <footer className="mt-2xl py-lg text-center w-full max-w-2xl">
          <div className="flex justify-center gap-base mb-sm">
            {[false, true, false, false].map((active, i) => (
              <div key={i} className={`w-8 h-1.5 rounded-full ${active ? 'bg-primary' : 'bg-outline-variant'}`}></div>
            ))}
          </div>
          <p className="text-label-sm text-outline">Step 2 of 4: Identity Mapping</p>
        </footer>
      </main>
    </div>
  )
}
