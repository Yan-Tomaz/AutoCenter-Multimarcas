import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Stock from './pages/Stock'
import CarDetail from './pages/CarDetail'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/estoque" element={<Stock />} />
      <Route path="/carro/:id" element={<CarDetail />} />
      <Route path="/sobre" element={<About />} />
      <Route path="/contato" element={<Contact />} />
    </Routes>
  )
}

export default App