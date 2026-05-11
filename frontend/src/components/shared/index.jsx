import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { format } from 'date-fns'
import { es, enUS, ptBR } from 'date-fns/locale'
import { Card, Badge } from '../ui'
import clsx from 'clsx'

const localeMap = { es, en: enUS, pt: ptBR }

function useDateLocale() {
  const { i18n } = useTranslation()
  return localeMap[i18n.language] || es
}

export function AppointmentCard({ appointment, actions, compact = false }) {
  const { t } = useTranslation()
  const locale = useDateLocale()

  const placeKey = appointment.place
  const typeKey = appointment.doctorSpecialty

  const formattedDate = appointment.date
    ? format(new Date(appointment.date), compact ? 'dd MMM' : 'dd MMM yyyy', { locale })
    : '—'
  const formattedTime = appointment.time
    ? appointment.time.slice(0, 5)
    : '—'

  return (
    <Card hover={!!actions} className={clsx('flex flex-col gap-3', compact && 'p-4')}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-dark-800 text-sm">
            {typeKey ? t(`patient.appointments.types.${typeKey}`) : t('patient.appointments.appointmentFor')}
          </p>
          <p className="text-xs text-dark-800/50 mt-0.5">
            {appointment.patientFullName && `${appointment.patientFullName} · `}
            {appointment.doctorFullName}
          </p>
        </div>
        {appointment.status && (
          <Badge color={appointment.status === 'SCHEDULED' ? 'primary' : appointment.status === 'FINISHED' ? 'success' : 'neutral'}>
            {appointment.status === 'SCHEDULED' ? 'Agendada' : appointment.status === 'FINISHED' ? 'Terminada' : appointment.status}
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-4 text-xs text-dark-800/60">
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {formattedDate}
        </span>
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {formattedTime}
        </span>
        {placeKey && (
          <span className="flex items-center gap-1 truncate">
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <span className="truncate">{t(`patient.appointments.places.${placeKey}`)}</span>
          </span>
        )}
      </div>

      {actions && <div className="flex gap-2 pt-1">{actions}</div>}
    </Card>
  )
}

export function OrderCard({ order, actions }) {
  const { t } = useTranslation()
  const locale = useDateLocale()

  const typeKey = order.orderType
  const statusKey = order.status

  const statusColors = {
    AUTHORIZED: 'success',
    PENDING: 'warning',
    COMPLETED: 'neutral',
    IN_DELIVERY: 'blue',
    REQUESTING: 'primary',
  }

  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <p className="font-semibold text-dark-800 text-sm">
          {typeKey ? t(`patient.authorizations.orderTypes.${typeKey}`) : '—'}
        </p>
        {statusKey && (
          <Badge color={statusColors[statusKey] || 'neutral'}>
            {t(`patient.authorizations.statuses.${statusKey}`)}
          </Badge>
        )}
      </div>

      {order.description && (
        <p className="text-xs text-dark-800/60 leading-relaxed line-clamp-3">{order.description}</p>
      )}

      <div className="text-xs text-dark-800/50 space-y-0.5">
        {order.doctorFullName && (
          <p>{t('common.orderedBy')} <span className="font-medium text-dark-800/70">{order.doctorFullName}</span></p>
        )}
        {order.authorizedByFullName && (
          <p>{t('common.authorizedBy')} <span className="font-medium text-dark-800/70">{order.authorizedByFullName}</span></p>
        )}
        {order.createdAt && (
          <p>{format(new Date(order.createdAt), 'dd MMM yyyy HH:mm', { locale })}</p>
        )}
      </div>

      {actions && <div className="flex gap-2 pt-1">{actions}</div>}
    </Card>
  )
}

export function DocumentCard({ document }) {
  const { t } = useTranslation()
  const downloadUrl = `/api/common/download/${document.id}`

  return (
    <Card className="flex flex-col gap-3">
      <div className="w-full h-36 bg-surface-100 rounded-xl flex items-center justify-center overflow-hidden">
        <svg className="w-12 h-12 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      </div>
      <div>
        <p className="font-semibold text-dark-800 text-sm truncate">{document.name}</p>
        {document.uploadDate && (
          <p className="text-xs text-dark-800/50 mt-0.5">
            {format(new Date(document.uploadDate), 'dd MMM yyyy')}
          </p>
        )}
        {document.uploadByFullName && (
          <p className="text-xs text-dark-800/50">
            {t('common.uploadedBy')} {document.uploadByFullName}
          </p>
        )}
      </div>
      <a
        href={downloadUrl}
        target="_blank"
        rel="noreferrer"
        className="btn-ghost text-sm py-2 px-3 rounded-lg border border-primary-200 text-center font-medium"
      >
        {t('common.view')}
      </a>
    </Card>
  )
}

export function StatCard({ icon, label, value, color = 'primary' }) {
  const colorMap = {
    primary: 'bg-primary-50 text-primary-600',
    blue: 'bg-blue-50 text-blue-600',
    amber: 'bg-amber-50 text-amber-600',
    red: 'bg-red-50 text-red-600',
  }
  return (
    <Card className="flex items-center gap-4">
      <div className={clsx('w-12 h-12 rounded-xl flex items-center justify-center shrink-0', colorMap[color])}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-dark-800/50 font-medium uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-bold text-dark-800">{value ?? '—'}</p>
      </div>
    </Card>
  )
}

export function ServiceCard({ icon, title, onClick }) {
  return (
    <button
      onClick={onClick}
      className="glass-card p-5 flex items-center gap-4 w-full text-left hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 group"
    >
      <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600 shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-all duration-200">
        {icon}
      </div>
      <span className="text-sm font-medium text-dark-800 group-hover:text-primary-600 transition-colors">{title}</span>
      <svg className="w-4 h-4 text-dark-800/30 ml-auto group-hover:text-primary-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </button>
  )
}

export function SectionCarousel({ items, renderItem, perPage = 2, gridCols = 2, emptyState }) {
  const [page, setPage] = useState(0)

  if (!items || items.length === 0) return emptyState || null

  const totalPages = Math.ceil(items.length / perPage)
  const visible    = items.slice(page * perPage, (page + 1) * perPage)

  const colClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  }[gridCols] || 'grid-cols-1 sm:grid-cols-2'

  return (
    <div className="space-y-3">
      <div className={`grid ${colClass} gap-3`}>
        {visible.map((item, i) => renderItem(item, page * perPage + i))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
            className={clsx(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all duration-150',
              'border-surface-200 text-dark-800/60 hover:bg-surface-100 hover:text-dark-800',
              'disabled:opacity-30 disabled:cursor-not-allowed'
            )}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Anterior
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={clsx(
                  'rounded-full transition-all duration-200',
                  i === page
                    ? 'w-5 h-2 bg-primary-500'
                    : 'w-2 h-2 bg-surface-300 hover:bg-primary-300'
                )}
                aria-label={`Página ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={page + 1 >= totalPages}
            className={clsx(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all duration-150',
              'border-surface-200 text-dark-800/60 hover:bg-surface-100 hover:text-dark-800',
              'disabled:opacity-30 disabled:cursor-not-allowed'
            )}
          >
            Siguiente
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}

      {totalPages > 1 && (
        <p className="text-center text-xs text-dark-800/35 font-medium">
          {page + 1} / {totalPages} &nbsp;·&nbsp; {items.length} registros
        </p>
      )}
    </div>
  )
}