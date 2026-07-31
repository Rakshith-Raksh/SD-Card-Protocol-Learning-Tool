import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ProtocolProvider } from "./context/ProtocolContext";

createRoot(document.getElementById('root')).render(
 
    <ProtocolProvider>

    <App />

</ProtocolProvider>
)
