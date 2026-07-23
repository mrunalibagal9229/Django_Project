import React from 'react'
import {NavLink} from 'react-router-dom'
const Dashboard = () => {
  return (
    <div>
      
        <center>
            <h4>Dashboard Page</h4>
            <p>Check All Memebers Data here..</p>

            <nav>
              <NavLink to='IPLPage'>IPL Memeber Data</NavLink>
            </nav>
        </center>
      
    </div>
  )
}

export default Dashboard
