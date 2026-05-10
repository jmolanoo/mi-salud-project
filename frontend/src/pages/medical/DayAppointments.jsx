import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { medicalService } from '../../api/services'
import { PageHeader, SkeletonCard, EmptyState, Button } from '../../components/ui'
import { AppointmentCard, StatCard } from '../../components/shared'

const calIcon = <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
const checkIcon = <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>

export default function DayAppointments() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const { data, isLoading } = useQuery({
    queryKey: ['medical-day-appointments'],
    queryFn: () => medicalService.getDayAppointments().then((r) => r.data),
  })

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader title={t('medical.dayAppointments.title')} />

      <div className="grid grid-cols-2 gap-4">
        <StatCard icon={calIcon} label={t('medical.dayAppointments.scheduled')} value={data?.scheduled?.length ?? '—'} color="primary" />
        <StatCard icon={checkIcon} label={t('medical.dayAppointments.completed')} value={data?.completedCount ?? '—'} color="blue" />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{Array.from({length:4}).map((_,i)=><SkeletonCard key={i}/>)}</div>
      ) : !data?.scheduled?.length ? (
        <EmptyState icon="📅" title={t('medical.dayAppointments.noAppointments')} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.scheduled.map((a) => (
            <AppointmentCard
              key={a.id}
              appointment={a}
              actions={
                <Button size="sm" onClick={() => navigate(`/medical/attending/${a.id}`)}>
                  {t('medical.dayAppointments.attend')}
                </Button>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
