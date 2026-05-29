import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import { App } from './app.jsx'
import { WorkerBridgeProvider } from './worker-bridge.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WorkerBridgeProvider>
      <App />
    </WorkerBridgeProvider>
  </React.StrictMode>
)
