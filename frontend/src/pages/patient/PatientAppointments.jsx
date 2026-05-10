import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { patientService } from '../../api/services'
import { PageHeader, Tabs, EmptyState, SkeletonCard, Button, Modal } from '../../components/ui'
import { AppointmentCard } from '../../components/shared'

export default function PatientAppointments() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [tab, setTab] = useState('scheduled')
  const [cancelTarget, setCancelTarget] = useState(null)
  const [detailTarget, setDetailTarget] = useState(null)

  const { data, isLoading } = useQuery({
    queryKey: ['patient-appointments'],
    queryFn: () => patientService.getAppointments().then((r) => r.data),
  })

  const { mutate: cancel, isPending: cancelling } = useMutation({
    mutationFn: () => patientService.cancelAppointment({ appointmentId: cancelTarget.id }),
    onSuccess: () => {
      toast.success(t('common.confirm'))
      qc.invalidateQueries({ queryKey: ['patient-appointments'] })
      setCancelTarget(null)
    },
    onError: () => toast.error(t('common.error')),
  })

  const tabs = [
    { key: 'scheduled', label: t('patient.appointments.scheduled'), count: data?.scheduled?.length },
    { key: 'history', label: t('patient.appointments.history'), count: data?.finished?.length },
    { key: 'new', label: t('patient.appointments.schedule') },
  ]

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader
        title={t('patient.appointments.title')}
        action={
          <Button onClick={() => navigate('/patient/appointments/schedule')}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {t('patient.appointments.schedule')}
          </Button>
        }
      />

      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {tab === 'scheduled' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
          ) : data?.scheduled?.length ? (
            data.scheduled.map((a) => (
              <AppointmentCard
                key={a.id}
                appointment={a}
                actions={
                  <>
                    <Button variant="ghost" size="sm" onClick={() => setDetailTarget(a)}>
                      {t('common.moreDetails')}
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => setCancelTarget(a)}>
                      {t('common.cancel')}
                    </Button>
                  </>
                }
              />
            ))
          ) : (
            <div className="col-span-2">
              <EmptyState icon="📅" title={t('patient.appointments.noScheduled')} />
            </div>
          )}
        </div>
      )}

      {tab === 'history' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
          ) : data?.finished?.length ? (
            data.finished.map((a) => (
              <AppointmentCard
                key={a.id}
                appointment={a}
                actions={
                  <Button variant="ghost" size="sm" onClick={() => setDetailTarget(a)}>
                    {t('common.moreDetails')}
                  </Button>
                }
              />
            ))
          ) : (
            <div className="col-span-2">
              <EmptyState icon="🕐" title={t('patient.appointments.noHistory')} />
            </div>
          )}
        </div>
      )}

      {tab === 'new' && (
        <div className="glass-card p-10 flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center">
            <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-dark-800/60 text-sm">{t('patient.appointments.selectType')}</p>
          <Button onClick={() => navigate('/patient/appointments/schedule')}>
            {t('patient.appointments.schedule_btn')}
          </Button>
        </div>
      )}

      <Modal
        open={!!detailTarget}
        onClose={() => setDetailTarget(null)}
        title={t('patient.appointments.details')}
        footer={<Button variant="secondary" onClick={() => setDetailTarget(null)}>{t('common.close')}</Button>}
      >
        {detailTarget && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="label">{t('common.date')}</span><p className="font-medium">{detailTarget.date}</p></div>
              <div><span className="label">{t('common.time')}</span><p className="font-medium">{detailTarget.time?.slice(0,5)}</p></div>
            </div>
            <div><span className="label">{t('common.place')}</span>
              <p className="font-medium text-sm">{detailTarget.place ? t(`patient.appointments.places.${detailTarget.place}`) : '—'}</p>
            </div>
            <div><span className="label">{t('patient.appointments.attendedBy')}</span>
              <p className="font-medium text-sm">{detailTarget.doctorFullName}</p>
            </div>
            <div className="mt-4 pt-4 border-t border-surface-200">
              <p className="font-medium text-dark-800 text-sm mb-2">{t('patient.appointments.recommendations')}</p>
              <ul className="space-y-1.5">
                <li className="text-xs text-dark-800/60 flex items-start gap-2">
                  <span className="text-primary-500 mt-0.5">•</span>{t('patient.appointments.rec1')}
                </li>
                <li className="text-xs text-dark-800/60 flex items-start gap-2">
                  <span className="text-primary-500 mt-0.5">•</span>{t('patient.appointments.rec2')}
                </li>
              </ul>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={!!cancelTarget}
        onClose={() => setCancelTarget(null)}
        title={t('patient.appointments.confirmCancel')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setCancelTarget(null)}>{t('common.cancel')}</Button>
            <Button variant="danger" loading={cancelling} onClick={() => cancel()}>{t('common.confirm')}</Button>
          </>
        }
      >
        <p>{t('patient.appointments.cancelAppointment')}</p>
        {cancelTarget && (
          <div className="mt-3 p-3 bg-surface-100 rounded-xl text-sm space-y-1">
            <p><span className="font-medium">{t('common.date')}:</span> {cancelTarget.date}</p>
            <p><span className="font-medium">{t('common.time')}:</span> {cancelTarget.time?.slice(0,5)}</p>
            <p><span className="font-medium">{t('patient.appointments.attendedBy')}:</span> {cancelTarget.doctorFullName}</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
