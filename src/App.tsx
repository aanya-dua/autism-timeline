import './App.css'
import { useState } from 'react'
import HomePage from './components/HomePage'
import PageLayout from './components/PageLayout'

function App() {
  const [page, setPage] = useState<'home' | 'services' | 'jobs' | 'stats'>('home')

  return (
    <PageLayout>
      <h1 className="text-3xl font-bold text-blue-600">Hello</h1>
      <button onClick={() => setPage('home')}>Services</button>
      {page === 'home' && <h1>Home</h1>}
      {page === 'services' && <h1>Services</h1>}
      {page === 'home' && <HomePage onNext={() => setPage('services')} />}
    </PageLayout>
  )
}

export default App
