import { useState } from 'react'
import './App.css'
import SiteHeader from './components/SiteHeader'
import Marquee from './components/Marquee'
import SiteFooter from './components/SiteFooter'
import Home from './pages/Home'
import Services from './pages/Services'
import Contact from './pages/Contact'

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const pages = { home: <Home />, services: <Services />, contact: <Contact /> }

  return (
    <div id="root">
      <SiteHeader activeTab={activeTab} onTabChange={setActiveTab} />
      <Marquee />
      <div className="lace-top" aria-hidden="true" />
      <main className="app-shell">
        <div className="content-frame" role="main">{pages[activeTab]}</div>
        <SiteFooter />
      </main>
    </div>
  )
}

export default App
