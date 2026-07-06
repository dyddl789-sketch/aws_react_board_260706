import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import{BrowserRouter, Route, Routes}from 'react-router-dom'
import Home from './pages/Home'
import List from './pages/board/List'
import Read from './pages/board/Read'
import Insert from './pages/board/Insert'
import Update from './pages/board/Update'
import Delete from './pages/board/Delete'
function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/boards' element={<List/>}/>
        <Route path='/boards/:boardNo' element={<Read/>}/>
        <Route path='/boards/insert' element={<Insert/>}/>
        <Route path='/boards/update/:boardNo' element={<Update/>}/>
        <Route path='/boards/delete/:boardNo' element={<Delete/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
