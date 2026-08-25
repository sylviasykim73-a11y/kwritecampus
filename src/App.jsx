import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Mission from './pages/Mission'
import Result from './pages/Result'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/mission/:id" element={<Mission />} />
      <Route path="/mission/:id/result" element={<Result />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
