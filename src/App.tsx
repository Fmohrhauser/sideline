import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Rankings from './components/Rankings'
import Coverage from './components/Coverage'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Team from './components/Team'
import Footer from './components/Footer'

function App() {
  return (
    <HashRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <Rankings />
            </>
          } />

          <Route path="/rankings" element={<Rankings preview />} />
          <Route path="/coverage" element={<Coverage />} />
          <Route path="/team" element={<Team />} />
        </Routes>
      </main>

      <Footer />
    </HashRouter>
  )
}

export default App