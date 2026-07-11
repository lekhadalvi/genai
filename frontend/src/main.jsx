import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import { ToastProvider } from './components/toast/ToastContext'
import './index.css'
import './global.css'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <ToastProvider>
      <App />
    </ToastProvider>
  </BrowserRouter>
)
