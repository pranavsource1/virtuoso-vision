'use client'
import { Fugaz_One } from 'next/font/google'
import React,{useState} from 'react'
import Button from './Button'
import { useAuth } from '@/context/AuthContext'


const fugaz = Fugaz_One ({
  subsets : ["latin"],
  weight: "400"
})

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegister , setIsRegister] = useState(false)
  const {signup, login} = useAuth() // Assuming you have a custom hook for authentication
  const [authenticating, setAuthenticating] = useState(false)
  async function handleSubmit() {
    if ( !email || !password || password.length < 6) {  
      return alert('Please enter a valid email and password (at least 6 characters).')
    }
    setAuthenticating(true)
     try {if (isRegister) {
      // Handle registration logic here
      console.log('Registering with:', { email, password })
      await signup  ( email, password )
    }else {
      // Handle login logic here
      console.log('Logging in with:', { email, password })
      await login ( email, password )
     }
      } catch (error) {
        console.log('Error during authentication:', error.message)
        if (error.code === 'auth/invalid-credential') {
          alert('Invalid credentials. Please check your email/password or register first.')
        } else if (error.code === 'auth/user-not-found') {
          alert('No account found with this email. Please register first.')
        } else if (error.code === 'auth/email-already-in-use') {
          alert('This email is already registered. Please log in instead.')
        } else {
          alert(error.message || 'An error occurred. Please try again.')
        }
      } finally {
        setAuthenticating(false)
      }

  }

  return (
    <div className='flex flex-col flex-1 justify-center items-center gap-4 '>

      <h3 className={'text-4xl sm:text-5xl md:text-6xl '+fugaz.className}> {isRegister ? 'Register' : 'Log in'} </h3> 
      <p>You're are one step closer to tracking your daily tasks!</p>
      <input value={email} onChange={(e) => setEmail(e.target.value)} className='w-full max-w-[400px] mx-auto px-3 duration-200 hover:border-indigo-600 focus:border-indigo-600 py-2 sm:py-3 border border-solid border-indigo-400 rounded-full outline-none' placeholder="Email Address"/>
      <input value={password} onChange={(e) => setPassword(e.target.value)} className='w-full max-w-[400px] mx-auto px-3 duration-200 hover:border-indigo-600 focus:border-indigo-600 py-2 sm:py-3 border border-solid border-indigo-400 rounded-full outline-none' placeholder="Password" type="password"/>
      <div className='max-w-[400px] w-full mx-auto'>
      <Button clickHandler={handleSubmit} text={authenticating ? "Authenticating..." : "Submit"} full />
      </div>
      <p className="text-center"> {isRegister ? "Already have an account?" : "Don't have an account?"} <button className="text-indigo-600 hover:underline cursor-pointer" onClick={() => setIsRegister(!isRegister)}> {isRegister ? 'Log in' : 'Sign up'} </button></p>
    </div>
  )
}
