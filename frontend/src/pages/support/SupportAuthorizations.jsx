import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { supportService } from '../../api/services'
import { PageHeader, SkeletonCard, EmptyState, Button, Modal } from '../../components/ui'
import { OrderCard } from '../../components/shared'

export default function SupportAuthorizations() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [authModal, setAuthModal] = useState(null)

  const { data, isLoading } = useQuery({
    queryKey: ['support-authorizations'],
    queryFn: () => supportService.getAuthorizations().then((r) => r.data),
  })

  const { mutate: authorize, isPending } = useMutation({
    mutationFn: (orderId) => supportService.authorizeOrder({ orderId }),
    onSuccess: () => {
      toast.success(t('common.confirm'))
      qc.invalidateQueries({ queryKey: ['support-authorizations'] })
      setAuthModal(null)
    },
    onError: () => toast.error(t('common.error')),
  })

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader title={t('support.authorizations.title')} />

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : !data?.length ? (
        <EmptyState icon="✅" title={t('support.authorizations.noPending')} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.map((o) => (
            <OrderCard
              key={o.id}
              order={o}
              actions={
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => setAuthModal(o)}>
                    {t('support.patientInfo.authorize')}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => navigate(`/support/patient/${o.patientId || o.id}`)}
                  >
                    {t('support.authorizations.viewPatient')}
                  </Button>
                </div>
              }
            />
          ))}
        </div>
      )}

      <Modal
        open={!!authModal}
        onClose={() => setAuthModal(null)}
        title={t('support.patientInfo.confirmAuth')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setAuthModal(null)}>{t('common.cancel')}</Button>
            <Button loading={isPending} onClick={() => authorize(authModal?.id)}>
              {t('common.confirm')}
            </Button>
          </>
        }
      >
        <p className="mb-3">{t('support.patientInfo.areYouSureAuth')}</p>
        {authModal && (
          <div className="p-3 bg-surface-100 rounded-xl text-sm space-y-1">
            <p><span className="font-medium">{t('support.patientInfo.orderId')}:</span> #{authModal.id}</p>
            <p><span className="font-medium">{t('common.description')}:</span> {authModal.description?.slice(0, 80)}…</p>
            <p><span className="font-medium">{t('common.orderedBy')}:</span> {authModal.doctorFullName}</p>
            {authModal.patientFullName && (
              <p><span className="font-medium">{t('support.authorizations.patient')}:</span> {authModal.patientFullName}</p>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
