
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import HomePage from './pages/HomePage'

function App() {

  return (
    <>
       <Router>
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/about" element={<h1>About Page</h1>} />
        </Routes>
       </Router>
    </>
  )
}

export default App
