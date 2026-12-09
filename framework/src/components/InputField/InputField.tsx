
interface InputFieldProps {
  id: string
  label: string
  type: 'email' | 'password'
  value: string
  autoComplete: string
  error: string
  onChange: (value: string) => void
  onBlur?: () => void
  onFocus?: () => void
}

// Универсальный компонент поля ввода
export function InputField({
  id,
  label,
  type,
  value,
  autoComplete,
  error,
  onChange,
  onBlur,
  onFocus,
}: InputFieldProps) {
  const labelClass = [
    value ? 'filed' : '',
    error ? 'error' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="form-field">
      <label htmlFor={id} className={labelClass}>
        <input
          id={id}
          type={type}
          value={value}
          autoComplete={autoComplete}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onBlur={onBlur}
          onFocus={onFocus}
        />

        <span>{label}</span>
      </label>

      {error && (
        <div
          id={`${id}-error`}
          className="input-error view"
          role="alert"
        >
          {error}
        </div>
      )}
    </div>
  )
}
