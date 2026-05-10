import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { medicalService } from '../../api/services'
import { PageHeader, Button, EmptyState } from '../../components/ui'

export default function MedicalPatients() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [submitted, setSubmitted] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['medical-patients', submitted],
    queryFn: () => medicalService.getPatients(submitted || undefined).then((r) => r.data),
  })

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader title={t('medical.patients.title')} />

      <div className="flex gap-3">
        <input
          className="input-field flex-1 max-w-sm"
          placeholder={t('medical.patients.searchPlaceholder')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && setSubmitted(search)}
        />
        <Button onClick={() => setSubmitted(search)}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {t('common.search')}
        </Button>
        {submitted && (
          <Button variant="ghost" onClick={() => { setSearch(''); setSubmitted('') }}>✕</Button>
        )}
      </div>

      {isLoading ? (
        <div className="glass-card overflow-hidden">
          <div className="divide-y divide-surface-200">
            {Array.from({length:5}).map((_,i) => (
              <div key={i} className="flex items-center gap-4 p-4">
                <div className="skeleton w-10 h-10 rounded-full" />
                <div className="flex-1 space-y-2"><div className="skeleton h-4 w-48" /><div className="skeleton h-3 w-32" /></div>
              </div>
            ))}
          </div>
        </div>
      ) : !data?.length ? (
        <EmptyState icon="👤" title={t('medical.patients.noPatients')} />
      ) : (
        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-200">
                <th className="text-left text-xs font-semibold text-dark-800/50 uppercase tracking-wide p-4">{t('common.picture')}</th>
                <th className="text-left text-xs font-semibold text-dark-800/50 uppercase tracking-wide p-4">{t('common.name')}</th>
                <th className="text-left text-xs font-semibold text-dark-800/50 uppercase tracking-wide p-4 hidden sm:table-cell">{t('user.profile.documentType')}</th>
                <th className="text-left text-xs font-semibold text-dark-800/50 uppercase tracking-wide p-4 hidden md:table-cell">{t('user.profile.documentNumber')}</th>
                <th className="p-4" />
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100">
              {data.map((p) => (
                <tr key={p.id} className="hover:bg-surface-50/50 transition-colors">
                  <td className="p-4">
                    <div className="w-10 h-10 rounded-full bg-primary-100 overflow-hidden flex items-center justify-center">
                      {p.profilePicturePath ? (
                        <img src={p.profilePicturePath} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-sm font-bold text-primary-600">{p.firstName?.[0]}</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-sm text-dark-800">{p.firstName} {p.lastName}</p>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    <span className="text-xs text-dark-800/60">{t(`user.documentTypes.${p.documentType}`)}</span>
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    <span className="text-xs text-dark-800/60 font-mono">{p.documentNumber}</span>
                  </td>
                  <td className="p-4 text-right">
                    <Button size="sm" variant="outline" onClick={() => navigate(`/medical/patient/${p.id}`)}>
                      {t('medical.patients.viewInfo')}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
