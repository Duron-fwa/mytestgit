import { useState } from 'react'
import { BottomNav, type TabId } from './components/BottomNav'
import { AnalysisPage } from './pages/AnalysisPage'
import { HomePage } from './pages/HomePage'
import { ProfilePage } from './pages/ProfilePage'
import { RecordsPage } from './pages/RecordsPage'
import './App.css'

function App() {
  const [tab, setTab] = useState<TabId>('home')

  return (
    <div className="app-shell">
      <main className="app-main">
        {tab === 'home' && <HomePage />}
        {tab === 'records' && <RecordsPage />}
        {tab === 'analysis' && <AnalysisPage />}
        {tab === 'profile' && <ProfilePage />}
      </main>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  )
}

export default App