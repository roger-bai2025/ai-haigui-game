import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Game from './pages/Game'
import Result from './pages/Result'

function App() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game/:storyId" element={<Game />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </div>
  )
}

export default App
