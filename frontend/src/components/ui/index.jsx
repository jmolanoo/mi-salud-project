import { forwardRef } from 'react'
import clsx from 'clsx'

export function Button({ children, variant = 'primary', size = 'md', className, loading, ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'
  const variants = {
    primary: 'bg-primary-500 hover:bg-primary-600 active:bg-primary-700 text-white shadow-sm hover:shadow-glow focus:ring-primary-400 rounded-xl',
    secondary: 'bg-white hover:bg-surface-50 text-dark-800 border border-surface-300 shadow-sm hover:shadow-card focus:ring-surface-300 rounded-xl',
    danger: 'bg-red-500 hover:bg-red-600 text-white shadow-sm focus:ring-red-400 rounded-xl',
    ghost: 'text-primary-600 hover:bg-primary-50 focus:ring-primary-300 rounded-xl',
    outline: 'border border-primary-400 text-primary-600 hover:bg-primary-50 focus:ring-primary-300 rounded-xl',
  }
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  }
  return (
    <button className={clsx(base, variants[variant], sizes[size], className)} disabled={loading || props.disabled} {...props}>
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  )
}

export const Input = forwardRef(function Input({ label, error, className, ...props }, ref) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="label">{label}</label>}
      <input
        ref={ref}
        className={clsx('input-field', error && 'border-red-400 focus:ring-red-400', className)}
        {...props}
      />
      {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
    </div>
  )
})

export const Select = forwardRef(function Select({ label, error, className, children, ...props }, ref) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="label">{label}</label>}
      <select
        ref={ref}
        className={clsx('select-field', error && 'border-red-400 focus:ring-red-400', className)}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
    </div>
  )
})

export const Textarea = forwardRef(function Textarea({ label, error, className, ...props }, ref) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="label">{label}</label>}
      <textarea
        ref={ref}
        className={clsx('input-field resize-none', error && 'border-red-400 focus:ring-red-400', className)}
        {...props}
      />
      {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
    </div>
  )
})

export function Card({ children, className, hover = false, ...props }) {
  return (
    <div
      className={clsx(
        'glass-card p-5 transition-all duration-200',
        hover && 'hover:shadow-card-hover hover:-translate-y-0.5 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function Badge({ children, color = 'primary', className }) {
  const colors = {
    primary: 'bg-primary-100 text-primary-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-red-100 text-red-700',
    neutral: 'bg-surface-200 text-dark-800/70',
    blue: 'bg-blue-100 text-blue-700',
  }
  return (
    <span className={clsx('status-badge', colors[color], className)}>
      {children}
    </span>
  )
}

export function Spinner({ size = 'md' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' }
  return (
    <div className={clsx('border-2 border-primary-200 border-t-primary-500 rounded-full animate-spin', sizes[size])} />
  )
}

export function Skeleton({ className }) {
  return <div className={clsx('skeleton h-4', className)} />
}

export function SkeletonCard() {
  return (
    <div className="glass-card p-5 space-y-3">
      <Skeleton className="h-5 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
      <Skeleton className="h-9 w-28 rounded-xl" />
    </div>
  )
}

export function Modal({ open, onClose, title, children, footer, size = 'md' }) {
  if (!open) return null
  const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-2xl' }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-dark-800/30 backdrop-blur-sm" onClick={onClose} />
      <div className={clsx('relative w-full glass-card animate-slide-up', sizes[size])}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-dark-800">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-surface-100 text-dark-800/50 hover:text-dark-800 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="text-dark-800/80 text-sm leading-relaxed">{children}</div>
        {footer && <div className="flex justify-end gap-3 mt-5 pt-4 border-t border-surface-200">{footer}</div>}
      </div>
    </div>
  )
}

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex gap-1.5 p-1 bg-surface-100/80 rounded-xl w-fit flex-wrap">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={clsx('tab-btn', active === tab.key && 'tab-btn-active')}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={clsx('ml-1.5 px-2 py-0.5 rounded-full text-xs', active === tab.key ? 'bg-white/25' : 'bg-surface-300')}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

export function EmptyState({ icon, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {icon && <div className="text-5xl mb-4 opacity-40">{icon}</div>}
      <p className="font-semibold text-dark-800/60 text-base">{title}</p>
      {description && <p className="text-sm text-dark-800/40 mt-1 max-w-xs">{description}</p>}
    </div>
  )
}

export function DetailRow({ label, value }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 py-2 border-b border-surface-200 last:border-0">
      <span className="text-xs font-medium text-dark-800/50 sm:w-40 uppercase tracking-wide">{label}</span>
      <span className="text-sm font-medium text-dark-800">{value || '—'}</span>
    </div>
  )
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold text-dark-800">{title}</h1>
        {subtitle && <p className="text-sm text-dark-800/50 mt-0.5">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}