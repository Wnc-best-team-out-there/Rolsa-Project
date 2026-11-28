import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import NavBar from './components/NavBar.jsx'
import Footer from './components/Footer.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="flex-1">
        <App />
      </main>
      <Footer />
    </div>
  </StrictMode>,
)
