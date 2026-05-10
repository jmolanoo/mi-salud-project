import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from './es'
import en from './en'
import pt from './pt'

i18n.use(initReactI18next).init({
  resources: { es, en, pt },
  lng: localStorage.getItem('lang') || 'es',
  fallbackLng: 'es',
  interpolation: { escapeValue: false },
})

export default i18n
