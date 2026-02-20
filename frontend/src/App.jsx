import { useState, useEffect } from 'react'
import Filters from './components/Filters'
import MachineCard from './components/MachineCard'
import './App.css'

function App() {
  const [machines, setMachines] = useState([])
  const [filteredMachines, setFilteredMachines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    category: 'all',
    location: 'all',
    availability: 'all',
    maxPrice: 25000,
  })

  useEffect(() => {
    fetchMachines()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [machines, filters])

  const fetchMachines = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:5000/machines')
      if (!response.ok) throw new Error('Failed to fetch machines')
      const data = await response.json()
      setMachines(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = machines

    if (filters.category !== 'all') {
      filtered = filtered.filter(m => m.category === filters.category)
    }

    if (filters.location !== 'all') {
      filtered = filtered.filter(m => m.location === filters.location)
    }

    if (filters.availability !== 'all') {
      const isAvailable = filters.availability === 'available'
      filtered = filtered.filter(m => m.available === isAvailable)
    }

    filtered = filtered.filter(m => m.price_per_day <= filters.maxPrice)

    setFilteredMachines(filtered)
  }

  const categories = [...new Set(machines.map(m => m.category))]
  const locations = [...new Set(machines.map(m => m.location))]

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading machines...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-screen">
        <div className="error-box">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={fetchMachines} className="retry-btn">
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="header-title">
            <h1>🏗️ MachineryHub</h1>
            <p>Find & Rent Construction Equipment</p>
          </div>
        </div>
      </header>

      <main className="main-content">
        <Filters
          filters={filters}
          onFilterChange={setFilters}
          categories={categories}
          locations={locations}
        />

        <div className="results-header">
          <h2>Available Machines</h2>
          <p className="result-count">
            Showing <strong>{filteredMachines.length}</strong> of <strong>{machines.length}</strong>
          </p>
        </div>

        {filteredMachines.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">📦</div>
            <h3>No machines found</h3>
            <p>Try adjusting your filters</p>
          </div>
        ) : (
          <div className="machines-grid">
            {filteredMachines.map(machine => (
              <MachineCard key={machine.id} machine={machine} />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>&copy; 2024 MachineryHub. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
