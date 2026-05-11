import { useTranslation } from 'react-i18next'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useRef } from 'react'
import { useAuthStore } from '../stores/authStore'
import toast from 'react-hot-toast'
import { commonService } from '../api/services'
import { Card, DetailRow, PageHeader, Spinner } from '../components/ui'

export default function UserProfilePage() {
  const { t } = useTranslation()
  const qc = useQueryClient()
  const inputRef = useRef()

  const { data: user, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: () => commonService.getUserProfile().then((r) => r.data),
  })

  const { mutate: uploadPhoto, isPending: uploading } = useMutation({
    mutationFn: (file) => commonService.uploadProfilePicture(file),
    onSuccess: ({ data }) => {
      toast.success(t('common.save'))
      qc.invalidateQueries({ queryKey: ['profile'] })
      },
    onError: () => toast.error(t('common.error')),
  })

  if (isLoading) return (
    <div className="flex items-center justify-center h-64">
      <Spinner size="lg" />
    </div>
  )

  const { role: authRole } = useAuthStore()
  const roleKey = authRole || 'ROLE_PATIENT'
  const docTypeKey = user?.documentType || 'cc'
  const genderKey = user?.gender || 'Male'

  return (
    <div className="animate-slide-up">
      <PageHeader title={t('user.profile.title')} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="flex flex-col items-center text-center gap-4">
          <div className="relative">
            <div className="w-32 h-32 rounded-2xl overflow-hidden bg-primary-100 border-4 border-white shadow-card">
              {user?.profilePicturePath ? (
                <img src={user.profilePicturePath} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary-400">
                    {(user?.firstName || '?')[0].toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            {uploading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/70 rounded-2xl">
                <Spinner />
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-bold text-dark-800">
              {user?.firstName} {user?.lastName}
            </h2>
            <span className="inline-block mt-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">
              {t(`user.roles.${roleKey}`)}
            </span>
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files[0] && uploadPhoto(e.target.files[0])}
          />
          <button
            onClick={() => inputRef.current?.click()}
            className="text-sm text-primary-600 font-medium hover:text-primary-700 flex items-center gap-1.5 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {t('user.profile.changePhoto')}
          </button>
        </Card>

        <div className="lg:col-span-2 space-y-5">
          <Card>
            <h3 className="font-semibold text-dark-800 mb-4 pb-2 border-b border-surface-200">
              {t('user.profile.personalInfo')}
            </h3>
            <div className="space-y-0.5">
              <DetailRow label={t('user.profile.names')} value={user?.firstName} />
              <DetailRow label={t('user.profile.lastNames')} value={user?.lastName} />
              <DetailRow label={t('user.profile.documentType')} value={t(`user.documentTypes.${docTypeKey}`)} />
              <DetailRow label={t('user.profile.documentNumber')} value={user?.documentNumber} />
              <DetailRow label={t('user.profile.gender')} value={t(`user.genders.${genderKey}`)} />
              <DetailRow label={t('user.profile.userRole')} value={t(`user.roles.${roleKey}`)} />
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold text-dark-800 mb-4 pb-2 border-b border-surface-200">
              {t('user.profile.contactInfo')}
            </h3>
            <div className="space-y-0.5">
              <DetailRow label={t('user.profile.phone')} value={user?.phoneNumber} />
              <DetailRow label={t('user.profile.email')} value={user?.email} />
              <DetailRow label={t('user.profile.address')} value={user?.address} />
              <DetailRow label={t('user.profile.department')} value={user?.department} />
              <DetailRow label={t('user.profile.city')} value={user?.city} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
