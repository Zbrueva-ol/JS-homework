import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'
import { LoginForm } from './components/LoginForm/LoginForm'
import './App.css'

function App() {
  return (
    <>
      <Header />

      <main className="main">
        <LoginForm />
      </main>

      <Footer />
    </>
  )
}

export default App