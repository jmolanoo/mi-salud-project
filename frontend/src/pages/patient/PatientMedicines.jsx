import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { patientService } from '../../api/services'
import { PageHeader, Tabs, EmptyState, SkeletonCard, Button, Modal, Select } from '../../components/ui'
import { OrderCard } from '../../components/shared'

export default function PatientMedicines() {
  const { t } = useTranslation()
  const qc = useQueryClient()
  const [tab, setTab] = useState('request')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [selectedOrderId, setSelectedOrderId] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['patient-medicines'],
    queryFn: () => patientService.getMedicines().then((r) => r.data),
  })

  const { mutate: requestMedicine, isPending } = useMutation({
    mutationFn: () => patientService.requestMedicine({ orderId: selectedOrderId }),
    onSuccess: () => {
      toast.success(t('common.confirm'))
      qc.invalidateQueries({ queryKey: ['patient-medicines'] })
      setConfirmOpen(false)
      setSelectedOrderId('')
      setTab('pending')
    },
    onError: () => toast.error(t('common.error')),
  })

  const tabs = [
    { key: 'request', label: t('patient.medicines.request') },
    { key: 'pending', label: t('patient.medicines.pending'), count: data?.inDelivery?.length },
    { key: 'received', label: t('patient.medicines.received'), count: data?.completed?.length },
  ]

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader title={t('patient.medicines.title')} />
      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {tab === 'request' && (
        <div className="glass-card p-8 max-w-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
              <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <div>
              <h2 className="font-semibold text-dark-800">{t('patient.medicines.request')}</h2>
              <p className="text-xs text-dark-800/50">{t('patient.medicines.requestDesc')}</p>
            </div>
          </div>

          {isLoading ? (
            <SkeletonCard />
          ) : !data?.authorized?.length ? (
            <EmptyState icon="💊" title={t('patient.medicines.noMedicines')} />
          ) : (
            <div className="space-y-4">
              <Select
                label={t('patient.medicines.selectOrder')}
                value={selectedOrderId}
                onChange={(e) => setSelectedOrderId(e.target.value)}
              >
                <option value="">{t('patient.medicines.selectOrderLabel')}</option>
                {data.authorized.map((o) => (
                  <option key={o.id} value={o.id}>
                    {t(`patient.authorizations.orderTypes.${o.orderType}`)} — {o.createdAt?.slice(0, 10)}
                  </option>
                ))}
              </Select>
              <Button
                onClick={() => {
                  if (!selectedOrderId) { toast.error(t('patient.medicines.selectOrderLabel')); return }
                  setConfirmOpen(true)
                }}
              >
                {t('common.continue')}
              </Button>
            </div>
          )}
        </div>
      )}

      {tab === 'pending' && (
        isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{Array.from({length:2}).map((_,i)=><SkeletonCard key={i}/>)}</div>
        ) : data?.inDelivery?.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.inDelivery.map((o) => <OrderCard key={o.id} order={o} />)}
          </div>
        ) : <EmptyState icon="🚚" title={t('patient.medicines.noMedicines')} />
      )}

      {tab === 'received' && (
        isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{Array.from({length:2}).map((_,i)=><SkeletonCard key={i}/>)}</div>
        ) : data?.completed?.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.completed.map((o) => <OrderCard key={o.id} order={o} />)}
          </div>
        ) : <EmptyState icon="✅" title={t('patient.medicines.noReceived')} />
      )}

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={t('patient.medicines.confirmRequest')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>{t('common.cancel')}</Button>
            <Button loading={isPending} onClick={() => requestMedicine()}>{t('common.confirm')}</Button>
          </>
        }
      >
        <p className="text-sm text-dark-800/70 mb-3">{t('patient.medicines.confirmAddress')}</p>
        <div className="p-3 bg-primary-50 rounded-xl">
          <p className="text-xs text-primary-700 font-medium">{t('patient.medicines.address')}</p>
          <p className="text-sm font-semibold text-dark-800 mt-0.5">
            {data?.authorized?.find(o => String(o.id) === String(selectedOrderId))?.description?.slice(0,60) || '—'}
          </p>
        </div>
      </Modal>
    </div>
  )
}
