import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Library from './pages/Library'
import Watch from './pages/Watch'
import Collections from './pages/Collections'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/library" element={<Library />} />
        <Route path="/watch/:videoId" element={<Watch />} />
        <Route path="/collections" element={<Collections />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
