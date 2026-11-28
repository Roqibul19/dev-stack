import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Banner from './components/Banner'
import Technologies from './components/Technologies'

function App() {
  const [technologies, setTechnologies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [stack, setStack] = useState([])

  useEffect(() => {
    fetch('/technologies.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load technologies')
        return res.json()
      })
      .then((data) => setTechnologies(data))
      .catch(() => setError('Could not load technologies. Please refresh the page.'))
      .finally(() => setLoading(false))
  }, [])

  const handleAdd = (tech) => {
    if (stack.some((item) => item.id === tech.id)) return
    setStack([...stack, tech])
  }

  return (
    <>
      <Navbar />
      <main>
        <Banner />
        <Technologies
          technologies={technologies}
          loading={loading}
          error={error}
          stack={stack}
          onAdd={handleAdd}
        />
      </main>
    </>
  )
}

export default App
