import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '../../stores/authStore'
import clsx from 'clsx'

const icons = {
  home: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  calendar: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  shield: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  document: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  clock: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  pill: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  ),
  users: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  clipboard: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  ),
  userPlus: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
    </svg>
  ),
}

function navByRole(t) {
  return {
    ROLE_PATIENT: [
      { to: '/patient/dashboard', icon: icons.home, label: t('nav.home') },
      { to: '/patient/appointments', icon: icons.calendar, label: t('nav.appointments') },
      { to: '/patient/authorizations', icon: icons.shield, label: t('nav.authorizations') },
      { to: '/patient/results', icon: icons.document, label: t('nav.results') },
      { to: '/patient/history', icon: icons.clock, label: t('nav.history') },
      { to: '/patient/medicines', icon: icons.pill, label: t('nav.medicines') },
    ],
    ROLE_MEDICAL_STAFF: [
      { to: '/medical/dashboard', icon: icons.home, label: t('nav.home') },
      { to: '/medical/day-appointments', icon: icons.calendar, label: t('nav.dayAppointments') },
      { to: '/medical/all-appointments', icon: icons.clipboard, label: t('nav.allAppointments') },
      { to: '/medical/patients', icon: icons.users, label: t('nav.myPatients') },
    ],
    ROLE_SUPPORT_STAFF: [
      { to: '/support/dashboard', icon: icons.home, label: t('nav.home') },
      { to: '/support/patients', icon: icons.users, label: t('nav.allPatients') },
      { to: '/support/authorizations', icon: icons.shield, label: t('nav.ordersToAuthorize') },
    ],
    ROLE_ADMIN: [
      { to: '/admin/dashboard', icon: icons.home, label: t('nav.home') },
      { to: '/admin/support-staff', icon: icons.users, label: t('nav.supportStaff') },
      { to: '/admin/medical-staff', icon: icons.clipboard, label: t('nav.medicalStaff') },
      { to: '/admin/register-staff', icon: icons.userPlus, label: t('nav.registerStaff') },
    ],
  }
}

export default function Sidebar() {
  const { t } = useTranslation()
  const { role } = useAuthStore()
  const links = navByRole(t)[role] || []

  return (
    <aside className="hidden lg:flex flex-col w-64 glass-sidebar h-screen p-4 gap-1 shrink-0">
      <div className="flex items-center gap-3 px-3 py-4 mb-2">
        <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center shadow-glow">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <div>
          <p className="font-bold text-dark-800 text-sm leading-none">Mi Salud</p>
          <p className="text-xs text-dark-800/40 mt-0.5">Portal de salud</p>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-0.5">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => clsx('nav-link', isActive && 'nav-link-active')}
          >
            {link.icon}
            <span className="text-sm">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="pt-2 border-t border-surface-200">
        <NavLink to="/profile" className={({ isActive }) => clsx('nav-link', isActive && 'nav-link-active')}>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="text-sm">{t('common.profile')}</span>
        </NavLink>
      </div>
    </aside>
  )
}
