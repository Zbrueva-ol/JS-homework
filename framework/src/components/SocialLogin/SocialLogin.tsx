import { useState } from 'react'

const imageUrl = 'https://img01.rl0.ru/afisha/e750x-i/daily.afisha.ru/uploads/images/c/41/c41512d4e682b09d381fb89d6c0d51d5.jpg'

export function SocialLogin() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="social-login">
      <h2 className="social-login-header">
        Войти через соцсети
      </h2>

      <button
        type="button"
        className="social-button"
        onClick={() => setIsOpen(true)}
      >
        ВКонтакте
      </button>

      <button
        type="button"
        className="social-button"
        onClick={() => setIsOpen(true)}
      >
        Telegram
      </button>

      {isOpen && (
        <button
          type="button"
          className="social-overlay"
          aria-label="Закрыть уведомление"
          onClick={() => setIsOpen(false)}
        >
          <span className="social-popup">
            <img src={imageUrl} alt="Иллюстрация" />
            <span>Пока в разработке</span>
          </span>
        </button>
      )}
    </div>
  )
}
