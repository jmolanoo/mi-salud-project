import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AuthLayout from '../../components/layout/AuthLayout'
import { Button, Card } from '../../components/ui'

export default function SuccessRegistrationPage() {
  const { t } = useTranslation()
  return (
    <AuthLayout>
      <Card className="animate-slide-up text-center">
        <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-dark-800 mb-2">{t('auth.successTitle')}</h1>
        <p className="text-sm text-dark-800/60 mb-8">{t('auth.successMessage')}</p>
        <Link to="/login">
          <Button className="w-full">{t('auth.login')}</Button>
        </Link>
      </Card>
    </AuthLayout>
  )
}
