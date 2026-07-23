import React from 'react'
import Login from './Login'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <center>
        <h3>CRUD Application</h3>
      </center>

      <Navbar/>

      <Routes>
        <Route path='/login' element= {<Login/>}/>
      </Routes>

      
    </div>
  )
}

export default App
