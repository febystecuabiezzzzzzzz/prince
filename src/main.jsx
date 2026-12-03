// Mengimpor React untuk pemeriksaan tambahan, renderer DOM, gaya global, dan aplikasi.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Memasang aplikasi React ke elemen root yang disediakan oleh index.html.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
