import { useState } from 'react'
import Landing from './components/Landing.jsx'
import Header from './components/Header.jsx'
import Experiment1 from './experiments/Experiment1.jsx'

const experiments = [
  { id: 1, label: 'Experiment 5.1', title: 'Student Management System (MVC)', component: Experiment1 },
]

export default function App() {
  const [page, setPage] = useState('home')
  if (page === 'home') return <Landing experiments={experiments} onSelect={setPage} />
  const current = experiments.find(e => e.id === page)
  const Component = current.component
  return (
    <div>
      <Header experiments={experiments} active={page} onSelect={setPage} onHome={() => setPage('home')} />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <Component />
      </main>
    </div>
  )
}
