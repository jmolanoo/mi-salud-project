import { useTranslation } from 'react-i18next'

export default function AuthLayout({ children }) {
  const { i18n } = useTranslation()

  const changeLang = (lang) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('lang', lang)
  }

  return (
    <div className="min-h-screen bg-mesh flex flex-col">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center shadow-glow">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <span className="font-bold text-dark-800">Mi Salud</span>
        </div>
        <div className="flex gap-1 bg-surface-100 rounded-lg p-1">
          {['es', 'en', 'pt'].map((l) => (
            <button
              key={l}
              onClick={() => changeLang(l)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                i18n.language === l ? 'bg-white text-primary-600 shadow-sm' : 'text-dark-800/50'
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">{children}</div>
      </div>

      <div className="text-center pb-6 text-xs text-dark-800/30">
        © {new Date().getFullYear()} Mi Salud · Portal de salud
      </div>
    </div>
  )
}
