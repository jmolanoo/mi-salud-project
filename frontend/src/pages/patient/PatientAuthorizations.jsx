import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { patientService } from '../../api/services'
import { PageHeader, Tabs, EmptyState, SkeletonCard, Button } from '../../components/ui'
import { OrderCard } from '../../components/shared'

export default function PatientAuthorizations() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [tab, setTab] = useState('authorized')

  const { data, isLoading } = useQuery({
    queryKey: ['patient-authorizations'],
    queryFn: () => patientService.getAuthorizations().then((r) => r.data),
  })

  const { mutate: requestAuth, isPending: requesting } = useMutation({
    mutationFn: (orderId) => patientService.requestAuthorization({ orderId }),
    onSuccess: () => {
      toast.success(t('common.confirm'))
      qc.invalidateQueries({ queryKey: ['patient-authorizations'] })
    },
    onError: () => toast.error(t('common.error')),
  })

  const handleProceed = (order) => {
    const map = {
      MEDICATION: '/patient/medicines',
      SPECIALIST_APPOINTMENT: '/patient/appointments/schedule',
      LAB_APPOINTMENT: '/patient/appointments/schedule',
    }
    navigate(map[order.orderType] || '/patient/authorizations')
  }

  const tabs = [
    { key: 'authorized', label: t('patient.authorizations.authorized'), count: data?.authorized?.length },
    { key: 'requesting', label: t('patient.authorizations.requesting'), count: data?.requesting?.length },
    { key: 'pending', label: t('patient.authorizations.pending'), count: data?.pending?.length },
    { key: 'completed', label: t('patient.authorizations.completed'), count: data?.completed?.length },
  ]

  const renderList = (items, emptyKey, actions) => {
    if (isLoading) return <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{Array.from({length:2}).map((_,i)=><SkeletonCard key={i}/>)}</div>
    if (!items?.length) return <EmptyState icon="📋" title={t(emptyKey)} />
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((o) => (
          <OrderCard key={o.id} order={o} actions={actions?.(o)} />
        ))}
      </div>
    )
  }

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader title={t('patient.authorizations.title')} />
      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {tab === 'authorized' && renderList(data?.authorized, 'patient.authorizations.noAuthorized', (o) => (
        <Button size="sm" onClick={() => handleProceed(o)}>{t('patient.authorizations.proceed')}</Button>
      ))}
      {tab === 'requesting' && renderList(data?.requesting, 'patient.authorizations.noRequesting', (o) => (
        <Button size="sm" loading={requesting} onClick={() => requestAuth(o.id)}>
          {t('patient.authorizations.requestAuth')}
        </Button>
      ))}
      {tab === 'pending' && renderList(data?.pending, 'patient.authorizations.noPending')}
      {tab === 'completed' && renderList(data?.completed, 'patient.authorizations.noCompleted')}
    </div>
  )
}
