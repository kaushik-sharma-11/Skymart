import React, { useContext } from 'react'
import { Mystore } from './Mystore'
import Register from './components/Register'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Shop from './components/Shop'
import Home from './components/Home'



const App = () => {

  let {toggle , flag , setFlag} = useContext(Mystore) 

  return (
    <div className='h-screen'>


      {
        flag ? <>
         {
        toggle ?  <Login /> : <Register />
      } </> :
       <Navbar />
      }
      
    </div>
  )
}

export default App
