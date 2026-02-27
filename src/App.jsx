import { useState } from 'react'
import { Routes , Route} from 'react-router-dom'
import Home from './Pages/Home'
import Service from './Pages/Service'
import Nav from './Components/Nav'
import Process from './Pages/Process'
import Contact from './Pages/Contact'
import Work from './Pages/Work'
import Footer from './Components/Footer'
import About from './Pages/About'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Nav />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/services' element={<Service/>} />
        <Route path='/process' element={<Process/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/our-work' element={<Work/>} />
        <Route path='/about' element={<About/>} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
