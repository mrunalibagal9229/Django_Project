import React from 'react'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import {Routes, Route} from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import IPLData from './pages/IPLData'

const App = () => {
  return (
    <div>
      <center>
        <h3>Crud App</h3>
      </center>
      <Navbar/>
      <Routes>
        <Route path = 'login' element = {<Login/>}></Route>
        <Route path = '/dashboard' element={<Dashboard/>}></Route>
        <Route path= '/IPLPage' element={<IPLData/>}> </Route>
      </Routes>
    </div>
  )
}

export default App
