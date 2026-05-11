import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { medicalService, commonService } from '../../api/services'
import { PageHeader, Button, Select, Card, DetailRow, Modal, EmptyState, Spinner } from '../../components/ui'
import { AppointmentCard, OrderCard, DocumentCard, SectionCarousel } from '../../components/shared'

export default function MedicalPatientInfo() {
  const { t } = useTranslation()
  const { id } = useParams()
  const navigate = useNavigate()
  const [docModal, setDocModal] = useState(false)
  const [docFile, setDocFile] = useState(null)
  const [docType, setDocType] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['medical-patient', id],
    queryFn: () => medicalService.getPatientInfo(id).then((r) => r.data),
  })

  const { mutate: uploadDoc, isPending: uploading } = useMutation({
    mutationFn: () => commonService.uploadDocument(docFile, docType, Number(id)),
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

  const { patient, appointments, orders, documents } = data || {}

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader
        title={t('medical.patientInfo.title')}
        action={<Button variant="secondary" onClick={() => navigate(-1)}>{t('common.back')}</Button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="flex flex-col items-center text-center gap-3 h-fit">
          <div className="w-24 h-24 rounded-2xl bg-primary-100 overflow-hidden flex items-center justify-center">
            {patient?.profilePicturePath ? (
              <img src={patient.profilePicturePath} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="text-3xl font-bold text-primary-600">{patient?.firstName?.[0]}</span>
            )}
          </div>
          <div>
            <h2 className="font-bold text-dark-800">{patient?.firstName} {patient?.lastName}</h2>
            <p className="text-xs text-dark-800/50 font-mono">{patient?.documentNumber}</p>
          </div>
          <div className="w-full space-y-0.5 text-left">
            <DetailRow label={t('user.profile.phone')} value={patient?.phoneNumber} />
            <DetailRow label={t('user.profile.email')} value={patient?.email} />
          </div>
          <Button variant="outline" className="w-full" onClick={() => setDocModal(true)}>
            {t('medical.attending.uploadDocument')}
          </Button>
        </Card>

        <div className="lg:col-span-2 space-y-8">

          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-dark-800">{t('medical.patientInfo.lastAppointments')}</h3>
              {appointments?.length > 0 && (
                <span className="text-xs text-dark-800/40 font-medium">{appointments.length} citas</span>
              )}
            </div>
            <SectionCarousel
              items={appointments || []}
              perPage={2}
              gridCols={2}
              renderItem={(a) => <AppointmentCard key={a.id} appointment={a} compact />}
              emptyState={<EmptyState icon="📅" title={t('medical.patientInfo.noAppointments')} />}
            />
          </section>

          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-dark-800">{t('medical.patientInfo.lastOrders')}</h3>
              {orders?.length > 0 && (
                <span className="text-xs text-dark-800/40 font-medium">{orders.length} órdenes</span>
              )}
            </div>
            <SectionCarousel
              items={orders || []}
              perPage={2}
              gridCols={2}
              renderItem={(o) => <OrderCard key={o.id} order={o} />}
              emptyState={<EmptyState icon="📋" title={t('medical.patientInfo.noOrders')} />}
            />
          </section>

          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-dark-800">{t('medical.patientInfo.lastResults')}</h3>
              {documents?.length > 0 && (
                <span className="text-xs text-dark-800/40 font-medium">{documents.length} documentos</span>
              )}
            </div>
            <SectionCarousel
              items={documents || []}
              perPage={3}
              gridCols={3}
              renderItem={(d) => <DocumentCard key={d.id} document={d} />}
              emptyState={<EmptyState icon="📄" title={t('medical.patientInfo.noDocuments')} />}
            />
          </section>

        </div>
      </div>

      <Modal
        open={docModal}
        onClose={() => setDocModal(false)}
        title={t('medical.attending.uploadDocument')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDocModal(false)}>{t('common.cancel')}</Button>
            <Button loading={uploading} disabled={!docFile || !docType} onClick={() => uploadDoc()}>
              {t('medical.attending.confirmUpload')}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Select label={t('medical.attending.documentType')} value={docType} onChange={(e) => setDocType(e.target.value)}>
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
              className="input-field"
              onChange={(e) => setDocFile(e.target.files[0])}
            />
          </div>
          {docFile && (
            <p className="text-xs text-primary-600 bg-primary-50 rounded-lg px-3 py-2">{docFile.name}</p>
          )}
        </div>
      </Modal>
    </div>
  )
}