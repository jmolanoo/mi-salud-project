import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import AuthLayout from '../../components/layout/AuthLayout'
import { Button, Input, Select, Card } from '../../components/ui'
import { authService } from '../../api/services'
import { useAuthStore } from '../../stores/authStore'

export default function LoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)

  const { register, handleSubmit, formState: { errors } } = useForm()

  const { mutate, isPending } = useMutation({
    mutationFn: authService.login,
    onSuccess: ({ data }) => {
      setAuth(data)
      const map = {
        ROLE_PATIENT: '/patient/dashboard',
        ROLE_MEDICAL_STAFF: '/medical/dashboard',
        ROLE_SUPPORT_STAFF: '/support/dashboard',
        ROLE_ADMIN: '/admin/dashboard',
      }
      navigate(map[data.role] || '/')
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || t('auth.invalidPassword'))
    },
  })

  return (
    <AuthLayout>
      <Card className="animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-dark-800">{t('auth.loginTitle')}</h1>
          <p className="text-sm text-dark-800/50 mt-1">{t('auth.loginSubtitle')}</p>
        </div>

        <form onSubmit={handleSubmit((d) => mutate(d))} className="space-y-4">
          <Select
            label={t('auth.documentType')}
            {...register('documentType', { required: true })}
          >
            <option value="cc">{t('auth.cc')}</option>
            <option value="ti">{t('auth.ti')}</option>
            <option value="ce">{t('auth.ce')}</option>
            <option value="passport">{t('auth.passport')}</option>
          </Select>

          <Input
            label={t('auth.documentNumber')}
            placeholder="0000000000"
            error={errors.documentNumber?.message}
            {...register('documentNumber', { required: t('common.error') })}
          />

          <Input
            type="password"
            label={t('auth.password')}
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password', { required: t('common.error') })}
          />

          <Button type="submit" className="w-full mt-2" loading={isPending}>
            {t('auth.login')}
          </Button>
        </form>

        <p className="text-center text-sm text-dark-800/50 mt-6">
          <Link to="/register" className="text-primary-600 font-medium hover:text-primary-700 transition-colors">
            {t('auth.dontHaveAccount')}
          </Link>
        </p>
      </Card>
    </AuthLayout>
  )
}
