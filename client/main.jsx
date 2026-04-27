import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Toaster
      position="bottom-right"
      gutter={8}
      toastOptions={{
        duration: 3000,
        style: {
          background: '#1A1410',
          color: '#EDE6D8',
          border: '1px solid rgba(201,168,76,0.25)',
          fontFamily: 'Jost, sans-serif',
          fontWeight: '300',
          fontSize: '13px',
          borderRadius: '0',
          padding: '12px 16px',
        },
        success: {
          iconTheme: { primary: '#C9A84C', secondary: '#1A1410' },
        },
        error: {
          iconTheme: { primary: '#ef4444', secondary: '#1A1410' },
        },
      }}
    />
  </StrictMode>
)
