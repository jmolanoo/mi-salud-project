import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import { adminService } from '../../api/services'
import { PageHeader, EmptyState } from '../../components/ui'

export default function AdminSupportStaff() {
  const { t } = useTranslation()

  const { data, isLoading } = useQuery({
    queryKey: ['admin-support-staff'],
    queryFn: () => adminService.getSupportStaff().then((r) => r.data),
  })

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader title={t('admin.staff.supportStaff')} />

      {isLoading ? (
        <div className="glass-card overflow-hidden">
          <div className="divide-y divide-surface-200">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-4">
                <div className="skeleton w-10 h-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-4 w-48" />
                  <div className="skeleton h-3 w-32" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : !data?.length ? (
        <EmptyState icon="👥" title={t('admin.staff.noStaff')} />
      ) : (
        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-200">
                <th className="text-left text-xs font-semibold text-dark-800/50 uppercase tracking-wide p-4">{t('common.picture')}</th>
                <th className="text-left text-xs font-semibold text-dark-800/50 uppercase tracking-wide p-4">{t('common.name')}</th>
                <th className="text-left text-xs font-semibold text-dark-800/50 uppercase tracking-wide p-4 hidden sm:table-cell">{t('user.profile.documentType')}</th>
                <th className="text-left text-xs font-semibold text-dark-800/50 uppercase tracking-wide p-4 hidden md:table-cell">{t('user.profile.documentNumber')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100">
              {data.map((s) => (
                <tr key={s.id} className="hover:bg-surface-50/50 transition-colors">
                  <td className="p-4">
                    <div className="w-10 h-10 rounded-full bg-primary-100 overflow-hidden flex items-center justify-center">
                      {s.profilePicturePath ? (
                        <img src={s.profilePicturePath} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-sm font-bold text-primary-600">{s.firstName?.[0]}</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-sm text-dark-800">{s.firstName} {s.lastName}</p>
                    <p className="text-xs text-dark-800/40">{s.email}</p>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    <span className="text-xs text-dark-800/60">{t(`user.documentTypes.${s.documentType}`)}</span>
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    <span className="text-xs text-dark-800/60 font-mono">{s.documentNumber}</span>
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
