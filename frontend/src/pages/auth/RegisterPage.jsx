import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import toast from 'react-hot-toast'
import AuthLayout from '../../components/layout/AuthLayout'
import { Button, Input, Select, Card } from '../../components/ui'
import { authService } from '../../api/services'

export default function RegisterPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm()

  const { mutate, isPending } = useMutation({
    mutationFn: authService.register,
    onSuccess: ({ data }) => {
      if (data.error) { toast.error(t(`auth.${data.error.includes('ya') ? 'alreadyRegistered' : 'invalidDocument'}`)); return }
      sessionStorage.setItem('regDocNumber', data.documentNumber)
      sessionStorage.setItem('regMaskedEmail', data.maskedEmail)
      navigate('/validate-code')
    },
    onError: () => toast.error(t('auth.invalidDocument')),
  })

  return (
    <AuthLayout>
      <Card className="animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-dark-800">{t('auth.registerTitle')}</h1>
          <p className="text-sm text-dark-800/50 mt-1">{t('auth.registerSubtitle')}</p>
        </div>

        <form onSubmit={handleSubmit((d) => mutate(d))} className="space-y-4">
          <Select label={t('auth.documentType')} {...register('documentType', { required: true })}>
            <option value="cc">{t('auth.cc')}</option>
            <option value="ti">{t('auth.ti')}</option>
            <option value="ce">{t('auth.ce')}</option>
            <option value="passport">{t('auth.passport')}</option>
          </Select>
          <Input
            label={t('auth.documentNumber')}
            placeholder="0000000000"
            error={errors.documentNumber?.message}
            {...register('documentNumber', { required: true })}
          />
          <Button type="submit" className="w-full mt-2" loading={isPending}>
            {t('common.continue')}
          </Button>
        </form>

        <p className="text-center text-sm text-dark-800/50 mt-6">
          <Link to="/login" className="text-primary-600 font-medium hover:text-primary-700 transition-colors">
            {t('auth.alreadyHaveAccount')}
          </Link>
        </p>
      </Card>
    </AuthLayout>
  )
}
