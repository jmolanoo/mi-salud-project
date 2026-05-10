import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import { patientService } from '../../api/services'
import { PageHeader, EmptyState, SkeletonCard } from '../../components/ui'
import { AppointmentCard, OrderCard, DocumentCard } from '../../components/shared'

export default function PatientHistory() {
  const { t } = useTranslation()

  const { data, isLoading } = useQuery({
    queryKey: ['patient-history'],
    queryFn: () => patientService.getHistory().then((r) => r.data),
  })

  const Section = ({ title, children }) => (
    <section>
      <h2 className="text-base font-bold text-dark-800 mb-4">{title}</h2>
      {children}
    </section>
  )

  return (
    <div className="animate-slide-up space-y-8">
      <PageHeader title={t('patient.history.title')} subtitle={t('patient.history.subtitle')} />

      <Section title={t('patient.history.lastAppointments')}>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{Array.from({length:2}).map((_,i)=><SkeletonCard key={i}/>)}</div>
        ) : data?.appointments?.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.appointments.map((a) => <AppointmentCard key={a.id} appointment={a} />)}
          </div>
        ) : <EmptyState icon="📅" title={t('patient.history.noHistory')} />}
      </Section>

      <Section title={t('patient.history.lastOrders')}>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{Array.from({length:2}).map((_,i)=><SkeletonCard key={i}/>)}</div>
        ) : data?.orders?.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.orders.map((o) => <OrderCard key={o.id} order={o} />)}
          </div>
        ) : <EmptyState icon="📋" title={t('patient.history.noHistory')} />}
      </Section>

      <Section title={t('patient.history.lastResults')}>
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">{Array.from({length:3}).map((_,i)=><SkeletonCard key={i}/>)}</div>
        ) : data?.documents?.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.documents.map((d) => <DocumentCard key={d.id} document={d} />)}
          </div>
        ) : <EmptyState icon="📄" title={t('patient.history.noHistory')} />}
      </Section>
    </div>
  )
}
