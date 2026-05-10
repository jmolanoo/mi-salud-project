import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { ServiceCard } from '../../components/shared'

export default function SupportDashboard() {
  const { t } = useTranslation()
  const { firstName } = useAuthStore()
  const navigate = useNavigate()

  const services = [
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
      title: t('support.dashboard.helpPatients'),
      path: '/support/patients',
    },
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
      title: t('support.dashboard.authorizeOrders'),
      path: '/support/authorizations',
    },
  ]

  return (
    <div className="animate-slide-up space-y-8">
      <div className="glass-card p-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 bg-primary-100/50 rounded-full -translate-y-1/2 translate-x-1/2" />
        <p className="text-sm text-primary-600 font-medium relative">{t('support.dashboard.greeting')}</p>
        <h1 className="text-3xl font-bold text-dark-800 mt-0.5 relative">{firstName}</h1>
        <p className="text-dark-800/60 mt-2 text-sm max-w-sm relative">{t('support.dashboard.welcome')}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {services.map((s) => (
          <ServiceCard key={s.path} icon={s.icon} title={s.title} onClick={() => navigate(s.path)} />
        ))}
      </div>
    </div>
  )
}
