import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import AuthLayout from '../../components/layout/AuthLayout'
import { Button, Input, Card } from '../../components/ui'
import { authService } from '../../api/services'

export default function CreatePasswordPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const documentNumber = sessionStorage.getItem('regDocNumber') || ''
  const { register, handleSubmit, watch, formState: { errors } } = useForm()

  const { mutate, isPending } = useMutation({
    mutationFn: authService.createPassword,
    onSuccess: ({ data }) => {
      if (data.error) { toast.error(t('auth.passwordsDoNotMatch')); return }
      sessionStorage.clear()
      navigate('/register-success')
    },
    onError: () => toast.error(t('common.error')),
  })

  return (
    <AuthLayout>
      <Card className="animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-dark-800">{t('auth.createPasswordTitle')}</h1>
        </div>

        <form
          onSubmit={handleSubmit((d) =>
            mutate({ documentNumber, password: d.password, confirmPassword: d.confirmPassword })
          )}
          className="space-y-4"
        >
          <Input
            type="password"
            label={t('auth.newPassword')}
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password', { required: true, minLength: 4 })}
          />
          <Input
            type="password"
            label={t('auth.confirmPassword')}
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword', {
              required: true,
              validate: (v) => v === watch('password') || t('auth.passwordsDoNotMatch'),
            })}
          />
          <Button type="submit" className="w-full mt-2" loading={isPending}>
            {t('auth.create')}
          </Button>
        </form>
      </Card>
    </AuthLayout>
  )
}
