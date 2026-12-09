import { SocialLogin } from '../SocialLogin/SocialLogin'
import { useEffect, type FormEvent } from 'react'
import { InputField } from '../InputField/InputField'
import { useAuthStore } from '../../store/authStore'

// Основной компонент формы авторизации
export function LoginForm() {
  const {
    email,
    password,
    remember,
    emailError,
    passwordError,
    message,
    messageType,
    setEmail,
    setPassword,
    setRemember,
    restoreSession,
    login,
    validateEmail,
    clearEmailError,
  } = useAuthStore()

  // Восстанавливаем сохранённые данные при загрузке
  useEffect(() => {
    restoreSession()
  }, [restoreSession])

  // Обрабатываем отправку формы
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    login()
  }

  const isFilled = Boolean(email && password)

  return (
    <section className="form">
      <h1 className="title">Авторизация</h1>

      <form id="login-form" noValidate onSubmit={handleSubmit}>
        <SocialLogin />

        <p className="form-divider">
            Или войдите по email
        </p>
        <InputField
          id="email"
          label="Электронная почта"
          type="email"
          value={email}
          autoComplete="email"
          error={emailError}
          onChange={setEmail}
          onBlur={validateEmail}
          onFocus={clearEmailError}
        />

        <InputField
          id="password"
          label="Пароль"
          type="password"
          value={password}
          autoComplete="current-password"
          error={passwordError}
          onChange={setPassword}
        />

        <div className="remember-session">
          <label>
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            Сохранять сессию
          </label>
        </div>

        <button
          type="submit"
          className={`button ${isFilled ? '' : 'disable'}`}
          disabled={!isFilled}
        >
          Войти
        </button>

        <div
          id="form-message"
          className={`form-message ${messageType ?? ''}`}
          role="status"
          aria-live="polite"
        >
          {message}
        </div>
      </form>
    </section>
  )
}
