import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

const VARIANTS = {
  success: {
    icon: CheckCircle2,
    ring: 'border-emerald-200',
    bg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    title: 'text-emerald-900',
  },
  error: {
    icon: AlertCircle,
    ring: 'border-red-200',
    bg: 'bg-red-50',
    iconColor: 'text-red-600',
    title: 'text-red-900',
  },
  info: {
    icon: Info,
    ring: 'border-slate-200',
    bg: 'bg-white',
    iconColor: 'text-teal-600',
    title: 'text-slate-900',
  },
}

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)
  const timers = useRef(new Map())

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
    const timer = timers.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timers.current.delete(id)
    }
  }, [])

  const push = useCallback(
    (message, { type = 'info', duration = 4000 } = {}) => {
      if (!message) return
      const id = ++idRef.current
      setToasts((prev) => [...prev, { id, message, type }])
      if (duration > 0) {
        const timer = setTimeout(() => dismiss(id), duration)
        timers.current.set(id, timer)
      }
      return id
    },
    [dismiss]
  )

  // Stable helper API so callers can do toast.success(...) / toast.error(...)
  const toast = useRef({
    show: (message, opts) => push(message, opts),
    success: (message, opts) => push(message, { ...opts, type: 'success' }),
    error: (message, opts) => push(message, { ...opts, type: 'error' }),
    info: (message, opts) => push(message, { ...opts, type: 'info' }),
    dismiss,
  })
  // Keep the closures fresh across renders.
  toast.current.show = (message, opts) => push(message, opts)
  toast.current.success = (message, opts) => push(message, { ...opts, type: 'success' })
  toast.current.error = (message, opts) => push(message, { ...opts, type: 'error' })
  toast.current.info = (message, opts) => push(message, { ...opts, type: 'info' })
  toast.current.dismiss = dismiss

  return (
    <ToastContext.Provider value={toast.current}>
      {children}

      {/* Toast viewport */}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm pointer-events-none">
        {toasts.map((t) => {
          const v = VARIANTS[t.type] || VARIANTS.info
          const Icon = v.icon
          return (
            <div
              key={t.id}
              role="status"
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border ${v.ring} ${v.bg} px-4 py-3 shadow-lg animate-[toastIn_180ms_ease-out]`}
            >
              <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${v.iconColor}`} />
              <p className={`flex-1 text-sm font-medium leading-snug ${v.title}`}>
                {t.message}
              </p>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="shrink-0 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return ctx
}
