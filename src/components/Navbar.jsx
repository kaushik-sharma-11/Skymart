import React, { useContext, useState } from 'react'
import Home from './Home'
import Shop from './Shop'
import { Mystore } from '../Mystore'

const Navbar = () => {

    let {setFlag,loggeduser} = useContext(Mystore)

    let [page , setPage] = useState(true)
    return (
        <div>

            <nav className='bg-linear-to-r from-gray-900 to-gray-950 flex py-4 px-35 justify-between font-medium sticky top-0'>

                <h1 className='text-white text-2xl'>⚡Sky <span className='text-lime-400'>Mart</span></h1>

                <div className='flex gap-5 text-gray-500'>

                    <h1 onClick={() => {setPage(true)}} className='hover:text-white active:text-lime-400'>Home</h1>
                    <h1 onClick={() => {setPage(false)}} className='hover:text-white active:text-lime-400'>Shop</h1>
                    <h1 className='hover:text-white active:text-lime-400'>About</h1>

                </div>

                <div className='flex gap-1.5'>

                    {
                    loggeduser.map((elem) => {

                        return <button className='text-gray-500 border rounded-[5px] px-1 py-0'>{elem.name}</button>
                    })
                }
                    
                    <button className='border text-gray-500  rounded-[5px] cursor-pointer'>🛒</button>
                    <button onClick={() => {setFlag(true)}} className='text-gray-500 hover:bg-red-400 border rounded-[5px] px-1 cursor-pointer'>Exit</button>
                </div>


            </nav>
            <div className='bg-white h-px sticky top-16'></div>

            <div>
                {
                    page ? <Home /> : <Shop />  
                }
            </div>


            <div className='bg-white h-px'></div>
            <footer className='p-5 text-center font-medium bg-linear-to-r from-gray-900 to-gray-950 border-2 '>

                <h1 className='text-lime-400 text-2xl'>⚡SkyMart</h1>
                <h1 className='text-gray-500'>© 2025 SkyMart • Built with React by <span className='text-lime-400'>Kaushik Sharma</span> </h1>


            </footer>



        </div>
    )
}

export default Navbar
