import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import { patientService } from '../../api/services'
import { PageHeader, Select, Button, EmptyState, SkeletonCard } from '../../components/ui'
import { DocumentCard } from '../../components/shared'

export default function PatientResults() {
  const { t } = useTranslation()
  const [docType, setDocType] = useState('')
  const [page, setPage] = useState(0)

  const { data, isLoading } = useQuery({
    queryKey: ['patient-results', docType, page],
    queryFn: () => patientService.getResults({ documentType: docType || undefined, page }).then((r) => r.data),
  })

  const filters = [
    { value: '', label: t('common.all') },
    { value: 'LABORATORY_RESULT', label: t('patient.results.labResults') },
    { value: 'DIAGNOSTIC_IMAGE', label: t('patient.results.diagnosticImages') },
    { value: 'OTHER', label: t('patient.results.other') },
  ]

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader title={t('patient.results.title')} />

      <div className="flex items-end gap-3">
        <div className="w-56">
          <Select
            label={t('common.filter')}
            value={docType}
            onChange={(e) => { setDocType(e.target.value); setPage(0) }}
          >
            {filters.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : !data?.documents?.length ? (
        <EmptyState icon="📄" title={t('patient.results.noDocuments')} />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.documents.map((doc) => <DocumentCard key={doc.id} document={doc} />)}
          </div>

          {data.totalPages > 1 && (
            <div className="flex justify-center gap-2 pt-2">
              <Button variant="secondary" size="sm" disabled={page === 0} onClick={() => setPage(p => p - 1)}>
                ← {t('common.back')}
              </Button>
              <span className="px-4 py-2 text-sm text-dark-800/60 font-medium">
                {page + 1} / {data.totalPages}
              </span>
              <Button variant="secondary" size="sm" disabled={page + 1 >= data.totalPages} onClick={() => setPage(p => p + 1)}>
                {t('common.continue')} →
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
