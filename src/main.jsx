import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterApp } from "../src/router/RouterApp"
import { NavBar } from './components/Navbar'
import { Footer } from "./components/Footer"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NavBar />
    <RouterApp />
    <Footer />
  </StrictMode>,
)
