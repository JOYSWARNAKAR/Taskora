import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/react'
import './index.css'
import App from './App.jsx'

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {publishableKey ? (
      <ClerkProvider publishableKey={publishableKey}>
        <App />
      </ClerkProvider>
    ) : (
      <main className="clerk-configuration-required">
        <div>
          <p className="configuration-brand">taskora<span>.</span></p>
          <h1>Authentication setup required</h1>
          <p>
            Add <code>VITE_CLERK_PUBLISHABLE_KEY</code> to the frontend
            environment and restart the app to continue.
          </p>
        </div>
      </main>
    )}
  </StrictMode>,
)