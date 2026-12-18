import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import './portfolio-motion.css'
import './hover-interactions.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Missing app root element with id "root".')
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
