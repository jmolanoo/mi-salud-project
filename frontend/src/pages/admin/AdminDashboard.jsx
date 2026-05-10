import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { ServiceCard } from '../../components/shared'

export default function AdminDashboard() {
  const { t } = useTranslation()
  const { firstName } = useAuthStore()
  const navigate = useNavigate()

  const services = [
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
      title: t('nav.supportStaff'),
      path: '/admin/support-staff',
    },
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>,
      title: t('nav.medicalStaff'),
      path: '/admin/medical-staff',
    },
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>,
      title: t('nav.registerStaff'),
      path: '/admin/register-staff',
    },
  ]

  return (
    <div className="animate-slide-up space-y-8">
      <div className="glass-card p-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 bg-primary-100/50 rounded-full -translate-y-1/2 translate-x-1/2" />
        <p className="text-sm text-primary-600 font-medium relative">{t('admin.dashboard.greeting')}</p>
        <h1 className="text-3xl font-bold text-dark-800 mt-0.5 relative">{firstName}</h1>
        <p className="text-dark-800/60 mt-2 text-sm max-w-sm relative">{t('admin.dashboard.welcome')}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {services.map((s) => (
          <ServiceCard key={s.path} icon={s.icon} title={s.title} onClick={() => navigate(s.path)} />
        ))}
      </div>
    </div>
  )
}
