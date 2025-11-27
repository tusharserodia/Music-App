import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Search from './Pages/Search'
import PlayList from './Pages/PlayList'
import Liked from './Pages/Liked'
import Nav from './Components/Nav'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Nav />
      <Routes>
        <Route path='/' element = {<Home/>} />
        <Route path='/search' element = {<Search/>} />
        <Route path='/playlist' element = {<PlayList/>} />
        <Route path='/liked' element = {<Liked/>} />

      </Routes>
     
    </BrowserRouter>
     
    </>
  )
}

export default App
