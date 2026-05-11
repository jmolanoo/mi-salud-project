import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { medicalService, commonService } from '../../api/services'
import { PageHeader, Button, Select, Textarea, Modal, Card, DetailRow, Spinner } from '../../components/ui'

export default function AttendingAppointment() {
  const { t } = useTranslation()
  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()

  const [finishModal, setFinishModal] = useState(false)
  const [orderModal, setOrderModal] = useState(false)
  const [docModal, setDocModal] = useState(false)
  const [docFile, setDocFile] = useState(null)
  const [docType, setDocType] = useState('')

  const orderForm = useForm()

  const { data: appointment, isLoading } = useQuery({
    queryKey: ['appointment', id],
    queryFn: () => medicalService.getAppointment(id).then((r) => r.data),
  })

  const { mutate: finishAppointment, isPending: finishing } = useMutation({
    mutationFn: () => medicalService.finishAppointment({ appointmentId: Number(id) }),
    onSuccess: () => {
      toast.success(t('medical.attending.finishAppointment'))
      qc.invalidateQueries({ queryKey: ['medical-day-appointments'] })
      navigate('/medical/day-appointments')
    },
    onError: () => toast.error(t('common.error')),
  })

  const { mutate: createOrder, isPending: creatingOrder } = useMutation({
    mutationFn: (data) => medicalService.createOrder({ ...data, appointmentId: Number(id) }),
    onSuccess: () => {
      toast.success(t('common.confirm'))
      setOrderModal(false)
      orderForm.reset()
    },
    onError: () => toast.error(t('common.error')),
  })

  const { mutate: uploadDoc, isPending: uploading } = useMutation({
    mutationFn: () => commonService.uploadDocumentAppointment(docFile, docType, Number(id)),
    onSuccess: () => {
      toast.success(t('common.confirm'))
      setDocModal(false)
      setDocFile(null)
      setDocType('')
    },
    onError: () => toast.error(t('common.error')),
  })

  if (isLoading) return (
    <div className="flex items-center justify-center h-64"><Spinner size="lg" /></div>
  )

  const p = appointment?.patient || {}

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader
        title={t('medical.attending.title')}
        action={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => navigate(-1)}>
              {t('common.back')}
            </Button>
            {p.id && (
              <Button variant="outline" onClick={() => navigate(`/medical/patient/${p.id}`)}>
                {t('medical.attending.viewPatient')}
              </Button>
            )}
            <Button variant="danger" onClick={() => setFinishModal(true)}>
              {t('medical.attending.finishAppointment')}
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-semibold text-dark-800 mb-4 pb-2 border-b border-surface-200">
            {t('medical.attending.patientInfo')}
          </h2>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-100 overflow-hidden flex items-center justify-center shrink-0">
              {p.profilePicturePath ? (
                <img src={p.profilePicturePath} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xl font-bold text-primary-600">{p.firstName?.[0]}</span>
              )}
            </div>
            <div>
              <p className="font-bold text-dark-800">{p.firstName} {p.lastName}</p>
              <p className="text-xs text-dark-800/50">{p.documentNumber}</p>
            </div>
          </div>
          <div className="space-y-0.5">
            <DetailRow label={t('user.profile.gender')} value={p.gender ? t(`user.genders.${p.gender}`) : '—'} />
            <DetailRow label={t('user.profile.phone')} value={p.phoneNumber} />
            <DetailRow label={t('user.profile.email')} value={p.email} />
          </div>

          <div className="mt-5 pt-4 border-t border-surface-200">
            <h3 className="font-semibold text-dark-800 mb-3">{t('medical.attending.appointmentInfo')}</h3>
            <DetailRow label={t('common.date')} value={appointment?.date} />
            <DetailRow label={t('common.time')} value={appointment?.time?.slice(0,5)} />
            <DetailRow label={t('common.place')} value={appointment?.place ? t(`patient.appointments.places.${appointment.place}`) : '—'} />
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <h2 className="font-semibold text-dark-800 mb-4">{t('medical.attending.createOrder')}</h2>
            <Button variant="outline" className="w-full" onClick={() => setOrderModal(true)}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {t('medical.attending.doOrder')}
            </Button>
          </Card>

          <Card>
            <h2 className="font-semibold text-dark-800 mb-4">{t('medical.attending.uploadDocument')}</h2>
            <Button variant="outline" className="w-full" onClick={() => setDocModal(true)}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              {t('medical.attending.uploadDocument')}
            </Button>
          </Card>
        </div>
      </div>

      <Modal
        open={finishModal}
        onClose={() => setFinishModal(false)}
        title={t('medical.attending.confirmFinish')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setFinishModal(false)}>{t('common.cancel')}</Button>
            <Button variant="danger" loading={finishing} onClick={() => finishAppointment()}>{t('common.confirm')}</Button>
          </>
        }
      >
        <p className="mb-3">{t('medical.attending.areYouSureFinish')}</p>
        <div className="p-3 bg-surface-100 rounded-xl text-sm space-y-1">
          <p><span className="font-medium">{t('medical.allAppointments.patient')}:</span> {p.firstName} {p.lastName}</p>
          <p><span className="font-medium">{t('common.date')}:</span> {appointment?.date}</p>
          <p><span className="font-medium">{t('common.time')}:</span> {appointment?.time?.slice(0,5)}</p>
        </div>
      </Modal>

      <Modal
        open={orderModal}
        onClose={() => setOrderModal(false)}
        title={t('medical.attending.createOrder')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOrderModal(false)}>{t('common.cancel')}</Button>
            <Button loading={creatingOrder} onClick={orderForm.handleSubmit((d) => createOrder(d))}>
              {t('medical.attending.doOrder')}
            </Button>
          </>
        }
      >
        <form className="space-y-4">
          <Select label={t('medical.attending.orderType')} {...orderForm.register('orderType', { required: true })}>
            <option value="">{t('medical.attending.selectOrderType')}</option>
            <option value="MEDICATION">{t('medical.attending.medications')}</option>
            <option value="LAB_APPOINTMENT">{t('medical.attending.labAppointment')}</option>
            <option value="SPECIALIST_APPOINTMENT">{t('medical.attending.specialistAppointment')}</option>
          </Select>
          <Textarea
            label={t('common.description')}
            rows={5}
            {...orderForm.register('description', { required: true })}
          />
        </form>
      </Modal>

      <Modal
        open={docModal}
        onClose={() => setDocModal(false)}
        title={t('medical.attending.uploadDocument')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDocModal(false)}>{t('common.cancel')}</Button>
            <Button
              loading={uploading}
              disabled={!docFile || !docType}
              onClick={() => uploadDoc()}
            >
              {t('medical.attending.confirmUpload')}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Select
            label={t('medical.attending.documentType')}
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
          >
            <option value="">{t('medical.attending.selectDocType')}</option>
            <option value="DIAGNOSTIC_IMAGE">{t('medical.attending.diagnosticImage')}</option>
            <option value="LABORATORY_RESULT">{t('medical.attending.labResult')}</option>
            <option value="OTHER">{t('medical.attending.otherDoc')}</option>
          </Select>
          <div>
            <label className="label">{t('medical.attending.file')}</label>
            <input
              type="file"
              accept="application/pdf,image/*"
              className="input-field cursor-pointer"
              onChange={(e) => setDocFile(e.target.files[0])}
            />
          </div>
          {docFile && (
            <p className="text-xs text-primary-600 bg-primary-50 rounded-lg px-3 py-2">
              {docFile.name}
            </p>
          )}
        </div>
      </Modal>
    </div>
  )
}
