import React, { useContext } from 'react'
import { Mystore } from '../Mystore'

const Home = () => {

    let {loggeduser} = useContext(Mystore)

    console.log(loggeduser)

  return (
    <div className='py-20 px-50 bg-linear-to-r from-gray-900 to-gray-950 '>

        <div className='border-2 rounded-4xl border-gray-500 bg-linear-to-r from-gray-900 to-gray-950 flex justify-between items-center '>

            <div className='p-10 font-medium'>

                <h1 className='text-lime-400'>Hello 👋</h1>
                <h1 className='text-4xl text-white font-bold'>Welcome back,</h1>

                {
                    loggeduser.map((elem) => {

                        return <h1 className='text-4xl font-bold text-lime-400'>{elem.name}!</h1>
                    })
                }

                

                <p className='text-gray-500 mt-5'>Discover today's picks — hand-curated products across <br />
                 electronics, fashion, and more.</p>

                 <div className='mt-5'>
                    <button className='bg-lime-400 py-2 px-4 rounded-2xl'>Shop Now ➡️</button>
                    <button className='border py-2 px-4 rounded-2xl text-gray-500 ml-5 '>View all products</button>
                 </div>

            </div>

            <div className='p-10 '>

                <div className='border border-lime-400 bg-lime-400/10 rounded-2xl p-4 '>
                    <h1 className='text-center font-bold text-2xl text-lime-400'>20+</h1>
                    <h1 className='text-gray-500 font-medium'>Products available</h1>
                </div>

                <div className='border border-gray-500 mt-5 rounded-2xl p-4'>
                    <h1 className='text-center text-white text-2xl font-bold'>Free</h1>
                    <h1 className='text-gray-500 font-medium'>Delivery on $999+</h1>
                </div>



            </div>

        </div>

        <div className='mt-10 flex justify-between'>

            <div className='border-2 border-gray-500 rounded-2xl py-4 px-20'>

                <h1 className='font-bold text-white text-2xl'>0</h1>
                <h1 className='text-gray-500 font-medium'>Cart Items</h1>
                <h1 className='text-gray-600 font-semibold text-[12px]'>In your bag</h1>

            </div>

            <div className='border-2 border-gray-500 rounded-2xl py-4 px-20'>

                <h1 className='font-bold text-white text-2xl'>$0.00</h1>
                <h1 className='text-gray-500 font-medium'>Cart Value</h1>
                <h1 className='text-gray-600 font-semibold text-[12px]'>Ready to checkout</h1>

            </div>

            <div className='border-2 border-gray-500 rounded-2xl py-4 px-20'>

                <h1 className='font-bold text-white text-2xl'>5</h1>
                <h1 className='text-gray-500 font-medium'>Top Products</h1>
                <h1 className='text-gray-600 font-semibold text-[12px]'>Highly Rated</h1>

            </div>

            <div className='border-2 border-gray-500 rounded-2xl py-4 px-20'>

                <h1 className='font-bold text-white text-2xl'>6</h1>
                <h1 className='text-gray-500 font-medium'>Categories</h1>
                <h1 className='text-gray-600 font-semibold text-[12px]'>To Explore</h1>

            </div>
            
            

        </div>

        <div className='mt-10 flex justify-between'>

             <div className='border-2 border-gray-500 rounded-2xl py-4 px-20'>

                <h1 className='text-white font-medium'>Fast Delivery</h1>
                <h1 className='text-gray-600 font-semibold text-[12px]'>Same-day on select items</h1>

            </div>

            <div className='border-2 border-gray-500 rounded-2xl py-4 px-20'>

                <h1 className='text-white font-medium'>Secure Payments</h1>
                <h1 className='text-gray-600 font-semibold text-[12px]'>100% encrypted checkout</h1>

            </div>

            <div className='border-2 border-gray-500 rounded-2xl py-4 px-20'>

                <h1 className='text-white font-medium'>Best Prices</h1>
                <h1 className='text-gray-600 font-semibold text-[12px]'>Price-match guarantee</h1>

            </div>


        </div>
      
    </div>
  )
}

export default Home
