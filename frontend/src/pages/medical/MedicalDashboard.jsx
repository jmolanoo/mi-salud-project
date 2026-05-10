import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { PageHeader } from '../../components/ui'
import { ServiceCard } from '../../components/shared'

export default function MedicalDashboard() {
  const { t } = useTranslation()
  const { firstName } = useAuthStore()
  const navigate = useNavigate()

  const services = [
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
      title: t('medical.dashboard.todayAppointments'),
      path: '/medical/day-appointments',
    },
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>,
      title: t('medical.dashboard.scheduledAppointments'),
      path: '/medical/all-appointments',
    },
    {
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
      title: t('medical.dashboard.controlPatients'),
      path: '/medical/patients',
    },
  ]

  return (
    <div className="animate-slide-up space-y-8">
      <div className="glass-card p-8 flex items-center gap-6 overflow-hidden relative">
        <div className="absolute right-0 top-0 w-48 h-48 bg-primary-100/50 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute right-16 bottom-0 w-32 h-32 bg-primary-200/30 rounded-full translate-y-1/2" />
        <div className="relative">
          <p className="text-sm text-primary-600 font-medium">{t('medical.dashboard.greeting')}</p>
          <h1 className="text-3xl font-bold text-dark-800 mt-0.5">{firstName}</h1>
          <p className="text-dark-800/60 mt-2 text-sm max-w-sm">{t('medical.dashboard.welcome')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {services.map((s) => (
          <ServiceCard key={s.path} icon={s.icon} title={s.title} onClick={() => navigate(s.path)} />
        ))}
      </div>
    </div>
  )
}
