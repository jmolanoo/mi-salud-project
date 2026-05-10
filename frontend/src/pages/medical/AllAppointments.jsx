import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import { medicalService } from '../../api/services'
import { PageHeader, SkeletonCard, EmptyState } from '../../components/ui'
import { AppointmentCard } from '../../components/shared'

export default function AllAppointments() {
  const { t } = useTranslation()

  const { data, isLoading } = useQuery({
    queryKey: ['medical-all-appointments'],
    queryFn: () => medicalService.getAllAppointments().then((r) => r.data),
  })

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader title={t('medical.allAppointments.title')} />

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{Array.from({length:4}).map((_,i)=><SkeletonCard key={i}/>)}</div>
      ) : !data?.length ? (
        <EmptyState icon="📋" title={t('medical.allAppointments.noAppointments')} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.map((a) => <AppointmentCard key={a.id} appointment={a} />)}
        </div>
      )}
    </div>
  )
}
