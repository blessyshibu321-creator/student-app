import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navebar'
import View from './components/View'
import Add from './components/Add'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   
    <BrowserRouter>
     <Navbar/>
    <Routes>
     <Route path='/' element= {<View/>}/>
      <Route path='/Add' element= {<Add/>}/>
    </Routes>
    </BrowserRouter>
      

      </>
    
  )
}

export default App
