import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { patientService } from '../../api/services'
import { PageHeader, Button, Select, Card, EmptyState } from '../../components/ui'
import { AppointmentCard } from '../../components/shared'

const STEPS = { type: 0, order: 1, slot: 2 }

export default function ScheduleAppointment() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const qc = useQueryClient()

  const [step, setStep] = useState(STEPS.type)
  const [appointmentType, setAppointmentType] = useState('')
  const [availableSlots, setAvailableSlots] = useState([])
  const [authorizedOrders, setAuthorizedOrders] = useState([])
  const [selectedOrderId, setSelectedOrderId] = useState(null)
  const [requiresOrder, setRequiresOrder] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit } = useForm()

  const { mutate: submitType, isPending: loadingType } = useMutation({
    mutationFn: (data) => patientService.scheduleAppointment(data),
    onSuccess: ({ data }) => {
      setError('')
      if (data.error) { setError(data.error); return }
      if (data.requiresOrder) {
        setRequiresOrder(true)
        setAuthorizedOrders(data.authorizedOrders || [])
        setStep(STEPS.order)
      } else {
        setAvailableSlots(data.appointments || [])
        setStep(STEPS.slot)
      }
    },
    onError: () => toast.error(t('common.error')),
  })

  const { mutate: confirmOrder, isPending: loadingOrder } = useMutation({
    mutationFn: (data) => patientService.confirmOrder(data),
    onSuccess: ({ data }) => {
      setAvailableSlots(data.appointments || [])
      setSelectedOrderId(data.orderId)
      setStep(STEPS.slot)
    },
    onError: () => toast.error(t('common.error')),
  })

  const { mutate: confirmSchedule, isPending: confirming } = useMutation({
    mutationFn: (appointmentId) =>
      patientService.confirmSchedule({ appointmentId, orderId: selectedOrderId }),
    onSuccess: () => {
      toast.success(t('common.confirm'))
      qc.invalidateQueries({ queryKey: ['patient-appointments'] })
      navigate('/patient/appointments')
    },
    onError: () => toast.error(t('common.error')),
  })

  const typeOptions = [
    { value: 'GENERAL', label: t('patient.appointments.general') },
    { value: 'DENTISTRY', label: t('patient.appointments.dentist') },
    { value: 'LABORATORY', label: t('patient.appointments.lab') },
    { value: 'SPECIALIST', label: t('patient.appointments.specialist') },
  ]

  const steps = [
    t('patient.appointments.selectType'),
    requiresOrder ? t('patient.appointments.selectOrder') : null,
    t('patient.appointments.selectAvailable'),
  ].filter(Boolean)

  return (
    <div className="animate-slide-up max-w-2xl">
      <PageHeader title={t('patient.appointments.schedule')} />

      <div className="flex items-center gap-2 mb-8">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i <= step ? 'bg-primary-500 text-white' : 'bg-surface-200 text-dark-800/40'}`}>
              {i + 1}
            </div>
            {i < 2 && <div className={`h-0.5 w-12 transition-all ${i < step ? 'bg-primary-400' : 'bg-surface-200'}`} />}
          </div>
        ))}
      </div>

      {step === STEPS.type && (
        <Card>
          <h2 className="font-semibold text-dark-800 mb-4">{t('patient.appointments.selectType')}</h2>
          <form onSubmit={handleSubmit((d) => { setAppointmentType(d.appointmentType); submitType(d) })} className="space-y-4">
            <Select label={t('patient.appointments.typeLabel')} {...register('appointmentType', { required: true })}>
              <option value="">{t('patient.appointments.typeLabel')}</option>
              {typeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </Select>
            {error && <p className="text-sm text-red-500 bg-red-50 rounded-xl px-4 py-2">{error}</p>}
            <div className="flex gap-3 pt-2">
              <Button variant="secondary" type="button" onClick={() => navigate('/patient/appointments')}>
                {t('common.back')}
              </Button>
              <Button type="submit" loading={loadingType}>{t('common.continue')}</Button>
            </div>
          </form>
        </Card>
      )}

      {step === STEPS.order && (
        <Card>
          <h2 className="font-semibold text-dark-800 mb-4">{t('patient.appointments.selectOrder')}</h2>
          {authorizedOrders.length === 0 ? (
            <EmptyState icon="📋" title={t('patient.appointments.noOrderAuth')} />
          ) : (
            <div className="space-y-4">
              <Select label={t('patient.appointments.selectOrderLabel')}
                onChange={(e) => setSelectedOrderId(e.target.value)}>
                <option value="">{t('patient.appointments.selectOrderLabel')}</option>
                {authorizedOrders.map((o) => (
                  <option key={o.id} value={o.id}>
                    {t(`patient.authorizations.orderTypes.${o.orderType}`)} — {o.createdAt?.slice(0, 10)}
                  </option>
                ))}
              </Select>
              <div className="flex gap-3 pt-2">
                <Button variant="secondary" onClick={() => setStep(STEPS.type)}>{t('common.back')}</Button>
                <Button
                  loading={loadingOrder}
                  onClick={() => {
                    if (!selectedOrderId) { toast.error(t('patient.appointments.selectOrderLabel')); return }
                    confirmOrder({ orderId: selectedOrderId, appointmentType })
                  }}
                >
                  {t('common.continue')}
                </Button>
              </div>
            </div>
          )}
        </Card>
      )}

      {step === STEPS.slot && (
        <div className="space-y-4">
          <h2 className="font-semibold text-dark-800">{t('patient.appointments.selectAvailable')}</h2>
          {availableSlots.length === 0 ? (
            <EmptyState icon="📅" title={t('patient.appointments.noScheduled')} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableSlots.map((a) => (
                <AppointmentCard
                  key={a.id}
                  appointment={a}
                  actions={
                    <Button className="w-full" size="sm" loading={confirming} onClick={() => confirmSchedule(a.id)}>
                      {t('patient.appointments.schedule_btn')}
                    </Button>
                  }
                />
              ))}
            </div>
          )}
          <Button variant="secondary" onClick={() => setStep(requiresOrder ? STEPS.order : STEPS.type)}>
            {t('common.back')}
          </Button>
        </div>
      )}
    </div>
  )
}
