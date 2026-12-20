import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { Route, Routes } from 'react-router-dom'
import { Home } from './components/Home'
import { Error404 } from './components/Error404'
import { Login } from './components/Login'
import { Signup } from './components/Signup'
// import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      {/* <h1>todo_app</h1> */}
      <Routes>
        <Route path='/' element={<Login></Login>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/signup' element={<Signup></Signup>}></Route>
        <Route path='/home' element={<Home></Home>}></Route>
        <Route path='/*' element={<Error404></Error404>}></Route>
      </Routes>
    </div>
  )
}

export default App
