import { useState } from 'react'
import { useForm } from 'react-hook-form'

/**
 * Reusable split-screen auth form (used by Login & Signup).
 *
 * Props:
 *  - brand:        JSX rendered in the left gradient panel
 *  - title:        heading above the form
 *  - subtitle:     text under the heading
 *  - fields:       [{ name, label, type, placeholder, validation }]
 *  - submitLabel:  button text
 *  - loadingLabel: button text while submitting
 *  - loading:      disables the button + shows loadingLabel
 *  - serverError:  error string shown above the form
 *  - onSubmit:     (values) => void  — receives validated form values
 *  - footer:       JSX rendered under the form (e.g. link to the other page)
 */
const EyeIcon = ({ off }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    {off ? (
      <>
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
        <line x1="2" x2="22" y1="2" y2="22" />
      </>
    ) : (
      <>
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    )}
  </svg>
)

const Spinner = () => (
  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path
      className="opacity-90"
      fill="currentColor"
      d="M4 12a8 8 0 0 1 8-8V0C5.37 0 0 5.37 0 12h4Z"
    />
  </svg>
)

const Field = ({ field, register, error }) => {
  const isPassword = field.type === 'password'
  const [show, setShow] = useState(false)
  const type = isPassword ? (show ? 'text' : 'password') : field.type || 'text'

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">
        {field.label}
      </label>
      <div className="relative">
        <input
          type={type}
          placeholder={field.placeholder}
          autoComplete={field.autoComplete ?? (isPassword ? 'new-password' : 'off')}
          aria-invalid={error ? 'true' : 'false'}
          className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${
            error
              ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
              : 'border-slate-300 focus:border-violet-500 focus:ring-violet-200'
          } ${isPassword ? 'pr-11' : ''}`}
          {...register(field.name, field.validation)}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 transition hover:text-slate-600"
          >
            <EyeIcon off={show} />
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error.message}</p>}
    </div>
  )
}

const AuthForm = ({
  brand,
  title,
  subtitle,
  fields = [],
  submitLabel = 'Submit',
  loadingLabel = 'Please wait…',
  loading = false,
  serverError = '',
  onSubmit,
  footer,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  // Run the page's submit handler, then clear the fields each time.
  const submit = async (values) => {
    await onSubmit(values)
    reset()
  }

  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-slate-50 text-slate-900">
      {/* Brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-violet-600 via-fuchsia-600 to-indigo-700 p-12 text-white">
        <div className="absolute -top-24 -right-24 h-80 w-80 animate-pulse rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-fuchsia-300/20 blur-3xl" />
        <div className="absolute top-1/3 left-1/4 h-40 w-40 rounded-full bg-indigo-300/10 blur-2xl" />
        {brand}
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h2>
            {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
          </div>

          {serverError && (
            <div className="mb-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-0.5 h-4 w-4 shrink-0"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" x2="12" y1="8" y2="12" />
                <line x1="12" x2="12.01" y1="16" y2="16" />
              </svg>
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate autoComplete="off">
            {fields.map((field) => (
              <Field
                key={field.name}
                field={field}
                register={register}
                error={errors[field.name]}
              />
            ))}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 focus:ring-2 focus:ring-violet-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && <Spinner />}
              {loading ? loadingLabel : submitLabel}
            </button>
          </form>

          {footer && (
            <p className="mt-6 text-center text-sm text-slate-500">{footer}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuthForm
