import React, { useState } from 'react'

const Login = () => {
   const [form , setForm]= useState({email: "", password: ""})

    
   const nevigate = useNevigate()
  const  handleSubmit  = async(e)=>{
    e.preventDefault()

    const {data} = await axios.get(`/`)

    const user = data

    const finduser = user.find( (u)=> u.email == form.email)
    if(finduser != null)
    {

    }

  }
  const handleInput = (e)=>{
    const {name, value} =e.target 
    setForm({...form, [name]: value})
  }
  return (
    <div>
      
      <center>
        <form onSubmit={handleSubmit}>
        email: <input type="text" name = 'email' value={form.email} onChange={handleInput} required/><br></br><br></br>
        password: <input type="text" name = 'password' value={form.password} onChange={handleInput} required/><br></br><br></br>

        <button>Login</button>
      </form>
      </center>
    </div>
  )
}

export default Login
