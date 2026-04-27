import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Toggle from '../components/Toggle'

const CATEGORIES = [
  { icon: 'account_balance', label: 'Finance / Bank' },
  { icon: 'work', label: 'Work' },
  { icon: 'receipt_long', label: 'Bills' },
  { icon: 'shopping_bag', label: 'Orders' },
  { icon: 'video_call', label: 'Interviews' },
]

export default function AddKeywords() {
  const [selected, setSelected] = useState(new Set(['Work']))
  const [aiEnabled, setAiEnabled] = useState(true)
  const [keyword, setKeyword] = useState('')

  const toggleCategory = (label) => {
    const next = new Set(selected)
    next.has(label) ? next.delete(label) : next.add(label)
    setSelected(next)
  }

  return (
    <div className="bg-background text-on-background font-sans min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 pb-16 px-6 max-w-5xl mx-auto w-full">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full mb-4">
            <span className="material-symbols-outlined text-lg">security</span>
            <span className="text-label-sm font-semibold uppercase tracking-wider">Step 2: Preference Profile</span>
          </div>
          <h1 className="text-h1 font-bold text-on-background mb-4">What emails matter to you?</h1>
          <p className="text-body-lg text-outline max-w-2xl mx-auto">
            Help InboxGuardian prioritize your inbox by identifying the types of communication that require your immediate attention.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-outline-variant shadow-sm p-8 md:p-12 mb-8">
          <div className="space-y-12">
            <section>
              <h2 className="text-h3 font-semibold mb-6 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">label</span>
                Essential Categories
              </h2>
              <div className="flex flex-wrap gap-4">
                {CATEGORIES.map(({ icon, label }) => {
                  const isActive = selected.has(label)
                  return (
                    <button
                      key={label}
                      onClick={() => toggleCategory(label)}
                      className={`px-6 py-3 rounded-full border transition-all flex items-center gap-2 active:scale-95 shadow-sm
                        ${isActive ? 'border-primary bg-primary text-on-primary' : 'border-outline-variant bg-surface-container-lowest hover:border-primary hover:text-primary'}`}
                    >
                      <span className="material-symbols-outlined text-xl" style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>{icon}</span>
                      {label}
                      {isActive && <span className="material-symbols-outlined text-lg">check_circle</span>}
                    </button>
                  )
                })}
              </div>
            </section>

            <section className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-h3 font-semibold mb-6 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">key</span>
                  Custom Keywords
                </h2>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">add</span>
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="e.g. Project Apollo, Quarterly Report"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-outline-variant bg-surface-container-low focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-outline-variant text-body-md"
                  />
                </div>
                <p className="mt-3 text-label-sm text-outline px-1">Press Enter to add multiple keywords.</p>
              </div>

              <div className="flex flex-col justify-end">
                <div className="p-6 rounded-2xl bg-primary-container/10 border border-primary/20 flex items-start gap-4">
                  <div className="mt-1">
                    <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="text-label-md font-medium text-on-background">Enable AI smart detection (recommended)</h3>
                      <Toggle checked={aiEnabled} onChange={() => setAiEnabled(!aiEnabled)} />
                    </div>
                    <p className="text-body-sm text-on-surface-variant">
                      Our LLM-powered engine automatically identifies urgent threads even without specific keywords.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="mt-16 pt-8 border-t border-outline-variant flex justify-between items-center">
            <Link to="/add-mail" className="text-secondary font-medium hover:text-on-background transition-colors flex items-center gap-2">
              <span className="material-symbols-outlined">arrow_back</span>
              Previous
            </Link>
            <Link to="/alert-config" className="bg-primary text-on-primary px-10 py-4 rounded-xl font-bold text-body-md hover:bg-primary/90 transition-all shadow-lg active:scale-95 flex items-center gap-2">
              Continue
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: 'security', title: 'Zero-Knowledge Processing', desc: 'Keywords are encrypted locally and never shared with third parties.' },
            { icon: 'bolt', title: 'Real-time Prioritization', desc: 'Guardian Blue flags appear within milliseconds of receiving an email.' },
            { icon: 'sync', title: 'Cross-Device Sync', desc: 'Preferences sync across your mobile and desktop Guardian apps.' },
          ].map(({ icon, title, desc }) => (
            <div key={icon} className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 text-center">
              <span className="material-symbols-outlined text-primary mb-3 block text-3xl">{icon}</span>
              <h4 className="text-label-md font-medium mb-2">{title}</h4>
              <p className="text-body-sm text-outline">{desc}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
