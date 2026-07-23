import React, { useState } from 'react'
import api from '../services.js'
import { useNavigate } from 'react-router-dom'


const Login = () => {
    const [form, setForm] = useState({email:"", password: ""})

    const navigate = useNavigate()

    const handleSubmit = async(e)=>{
        e.preventDefault()
        console.log(form)

         try {

            const response = await api.post('/login/', form)

            if (response.data.status) {

                alert('Login Successful')

                setForm({ email: "", password: "" })

                navigate('/dashboard')

            } else {

                alert('Invalid User Credential')
            }

        } catch (error) {

            console.log(error)
            alert('Something went wrong')
        }
    

        setForm({email:"", password: ""})
    }

    const handleInput = (e)=>{
        const {name, value} = e.target
        setForm({...form, [name]: value})
    }

  return (
    <div>
        <center>
            <h3>Login Here..</h3>

            <form onSubmit={handleSubmit}>
                email: <input type="text" name='email' value={form.email} onChange={handleInput}  required/><br></br><br></br>
                password: <input type="text" name='password' value={form.password} onChange={handleInput}  required/><br></br><br></br>

                <button>Login here...</button>
            </form>
        </center>
      
    </div>
  )
}

export default Login
