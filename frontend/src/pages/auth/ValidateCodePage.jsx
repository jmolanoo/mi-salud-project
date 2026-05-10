import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import AuthLayout from '../../components/layout/AuthLayout'
import { Button, Input, Card } from '../../components/ui'
import { authService } from '../../api/services'

export default function ValidateCodePage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const documentNumber = sessionStorage.getItem('regDocNumber') || ''
  const maskedEmail = sessionStorage.getItem('regMaskedEmail') || ''
  const { register, handleSubmit, formState: { errors } } = useForm()

  const { mutate, isPending } = useMutation({
    mutationFn: authService.validateCode,
    onSuccess: ({ data }) => {
      if (data.error) { toast.error(t('auth.invalidCode')); return }
      navigate('/create-password')
    },
    onError: () => toast.error(t('auth.invalidCode')),
  })

  return (
    <AuthLayout>
      <Card className="animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-dark-800">{t('auth.verifyTitle')}</h1>
          <p className="text-sm text-dark-800/50 mt-1">{t('auth.verifySubtitle')}</p>
          {maskedEmail && (
            <p className="text-sm font-medium text-primary-600 mt-2 bg-primary-50 rounded-lg px-3 py-1.5 inline-block">
              {maskedEmail}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit((d) => mutate({ ...d, documentNumber }))} className="space-y-4">
          <Input
            label={t('auth.verificationCode')}
            placeholder="000000"
            maxLength={6}
            className="text-center text-2xl tracking-widest font-mono"
            error={errors.code?.message}
            {...register('code', { required: true, minLength: 6 })}
          />
          <Button type="submit" className="w-full mt-2" loading={isPending}>
            {t('auth.validate')}
          </Button>
        </form>
      </Card>
    </AuthLayout>
  )
}
