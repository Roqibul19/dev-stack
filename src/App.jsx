import { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import Navbar from './components/Navbar'
import Banner from './components/Banner'
import Technologies from './components/Technologies'
import YourStack from './components/YourStack'
import Footer from './components/Footer'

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
    if (stack.some((item) => item.id === tech.id)) {
      toast.warning(`${tech.name} is already in your stack!`)
      return
    }
    setStack([...stack, tech])
    toast.success(`${tech.name} added to your stack`)
  }

  const handleRemove = (tech) => {
    setStack(stack.filter((item) => item.id !== tech.id))
    toast.info(`${tech.name} removed from your stack`)
  }

  const handleRemoveAll = () => {
    setStack([])
    toast.error('All technologies removed from your stack')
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
        >
          <YourStack stack={stack} onRemove={handleRemove} onRemoveAll={handleRemoveAll} />
        </Technologies>
      </main>
      <Footer />
      <ToastContainer position="top-right" autoClose={2000} newestOnTop />
    </>
  )
}

export default App
