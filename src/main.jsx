import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Simulator from './Simulator.jsx'
import './styles.css'

const simulate = new URLSearchParams(window.location.search).has('simulate')
createRoot(document.getElementById('root')).render(simulate ? <Simulator /> : <App />)
