import './App.css'
import { useState } from 'react'
import HomePage from './components/HomePage'
import PageLayout from './components/PageLayout'
import { YEARS } from './data/Years.ts'
import ServicesPage from './components/ServicesPage'
import JobsPage from './components/JobsPage.tsx'
import StatsPage from './components/StatsPage.tsx'

function App() {
  const [page, setPage] = useState<'home' | 'services' | 'jobs' | 'stats'>('home')
  const [selectedYear, setSelectedYear] = useState(YEARS[0])

  return (
    <PageLayout>
      {page === 'home' && <HomePage
        onNext={() => setPage('services')}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
      />}
      {page === 'services' && <ServicesPage
        onNext={() => setPage('jobs')}
        onBack={() => setPage('home')}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
      />}
      {page === 'jobs' && <JobsPage
        onNext={() => setPage('stats')}
        onBack={() => setPage('services')}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
      />}
      {page === 'stats' && <StatsPage
        onNext={() => setPage('home')}
        onBack={() => setPage('jobs')}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
      />}
    </PageLayout>
  )
}

export default App
