import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { PageHeader } from '../../components/ui'
import { ServiceCard } from '../../components/shared'

const calendarIcon = (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
)
const shieldIcon = (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
)
const docIcon = (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
)
const pillIcon = (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
  </svg>
)

export default function PatientDashboard() {
  const { t } = useTranslation()
  const { firstName } = useAuthStore()
  const navigate = useNavigate()

  const services = [
    { icon: calendarIcon, title: t('patient.dashboard.scheduleConsult'), path: '/patient/appointments' },
    { icon: shieldIcon, title: t('patient.dashboard.manageAuth'), path: '/patient/authorizations' },
    { icon: docIcon, title: t('patient.dashboard.accessDocs'), path: '/patient/results' },
    { icon: pillIcon, title: t('patient.dashboard.requestMeds'), path: '/patient/medicines' },
  ]

  return (
    <div className="animate-slide-up space-y-8">
      <div className="glass-card p-8 flex items-center gap-6 overflow-hidden relative">
        <div className="absolute right-0 top-0 w-48 h-48 bg-primary-100/50 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute right-16 bottom-0 w-32 h-32 bg-primary-200/30 rounded-full translate-y-1/2" />
        <div className="relative">
          <p className="text-sm text-primary-600 font-medium">{t('patient.dashboard.greeting')}</p>
          <h1 className="text-3xl font-bold text-dark-800 mt-0.5">{firstName}</h1>
          <p className="text-dark-800/60 mt-2 text-sm max-w-sm">{t('patient.dashboard.welcome')}</p>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-dark-800 mb-4">{t('patient.dashboard.featuredServices')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {services.map((s) => (
            <ServiceCard key={s.path} icon={s.icon} title={s.title} onClick={() => navigate(s.path)} />
          ))}
        </div>
      </div>
    </div>
  )
}
