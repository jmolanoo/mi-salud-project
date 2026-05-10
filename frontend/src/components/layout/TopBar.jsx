import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { useQuery } from '@tanstack/react-query'
import { commonService } from '../../api/services'

export default function TopBar() {
  const { t, i18n } = useTranslation()
  const { logout, firstName } = useAuthStore()
  const navigate = useNavigate()

  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: () => commonService.getUserProfile().then((r) => r.data),
    staleTime: 60_000,
  })

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const changeLang = (lang) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('lang', lang)
  }

  const langs = [
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' },
    { code: 'pt', label: 'PT' },
  ]

  return (
    <header className="h-16 glass-sidebar border-b border-surface-200/60 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-2 lg:hidden">
        <div className="w-7 h-7 rounded-lg bg-primary-500 flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        <span className="font-bold text-sm text-dark-800">Mi Salud</span>
      </div>

      <div className="hidden lg:block" />

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 bg-surface-100 rounded-lg p-1">
          {langs.map((l) => (
            <button
              key={l.code}
              onClick={() => changeLang(l.code)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all duration-150 ${
                i18n.language === l.code
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-dark-800/50 hover:text-dark-800'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 bg-surface-100 rounded-xl px-3 py-1.5">
          <div className="w-7 h-7 rounded-full bg-primary-200 flex items-center justify-center overflow-hidden">
            {profile?.profilePicturePath ? (
              <img src={profile.profilePicturePath} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs font-bold text-primary-700">
                {(profile?.firstName || firstName || '?')[0].toUpperCase()}
              </span>
            )}
          </div>
          <span className="text-sm font-medium text-dark-800 hidden sm:block">
            {profile?.firstName || firstName}
          </span>
        </div>

        <button
          onClick={handleLogout}
          title={t('common.logout')}
          className="p-2 rounded-xl text-dark-800/50 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </header>
  )
}
