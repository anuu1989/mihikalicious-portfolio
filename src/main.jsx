import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css' // Before App, so component styles can override it
import App from './App'
import './fit-screen.css' // After App, so it can override component styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
