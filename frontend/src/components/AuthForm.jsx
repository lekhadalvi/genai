import React from 'react'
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
    formState: { errors },
  } = useForm()

  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-white text-slate-900">
      {/* Brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-violet-600 via-fuchsia-600 to-indigo-700 p-12 text-white">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-fuchsia-300/20 blur-3xl" />
        {brand}
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
            {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
          </div>

          {serverError && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-600">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            {fields.map((field) => (
              <div key={field.name}>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {field.label}
                </label>
                <input
                  type={field.type || 'text'}
                  placeholder={field.placeholder}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                  {...register(field.name, field.validation)}
                />
                {errors[field.name] && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors[field.name].message}
                  </p>
                )}
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-violet-600 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 focus:ring-2 focus:ring-violet-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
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
