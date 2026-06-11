import React, { useContext, useState } from 'react'
import { Mystore } from '../Mystore'
import { useForm } from 'react-hook-form'

const Login = () => {

    let { toggle, setToggle ,registereduser,setLoggeduser ,flag , setFlag } = useContext(Mystore)

    let {register , handleSubmit , reset , formState:{errors , isValid}} = useForm({mode:"onChange"})

    let handleLogFormSubmit = (data2) => {

        let user = registereduser.find((elem) => {

            return elem.email === data2.email && elem.password === data2.password

        })

        reset()

        if(user){

            alert('login sucess')
            localStorage.setItem("log user",JSON.stringify(user))
            setLoggeduser([user])
            setFlag(false)


        }else{
            alert('login failed')
            setFlag(true)
        }

    }

    return (

       <div className=' h-screen w-full flex'>

            <div className='h-full border border-white w-1/2 p-10 font-medium bg-linear-to-r from-gray-900 to-gray-950 '>

                <h1 className='text-3xl text-white'>⚡Sky <span className='text-lime-400'>Mart</span></h1> <br />

                <h1 className='mt-25 text-lime-400 '>WELCOME BACK</h1>

                <h1 className='mt-5 text-5xl text-white'>Shop the future.</h1>

                <h1 className='mt-3 text-shadow-green-600 text-5xl text-lime-400'>Today</h1>

                <p className='mt-8 text-gray-600'>Thousands of products, lightning-fast delivery, and <br /> prices that make your wallet happy.</p>

                <div className=' mt-5 w-full h-40 flex items-center justify-around'>

                    <div className='border-2 border-gray-500 w-40 h-20 rounded-[10px] flex flex-col items-center justify-center'>

                        <h1 className='text-lime-400'>20K+</h1>
                        <p className='text-gray-500'>Products</p>

                    </div>

                    <div className='border-2 border-gray-500 w-40 h-20 rounded-[10px] flex flex-col items-center justify-center'>

                        <h1 className='text-lime-400'>50K+</h1>
                        <p className='text-gray-500'>Users</p>

                    </div>

                    <div className='border-2 border-gray-500 w-40 h-20 rounded-[10px] flex flex-col items-center justify-center'>

                        <h1 className='text-lime-400'>4.9*</h1>
                        <p className='text-gray-500'>Rating</p>

                    </div>

                </div>

            </div>


            <div className='h-full w-1/2 bg-black flex items-center justify-center'>

                <div className='w-100 border border-gray-500 p-8 text-2xl text-gray-500 rounded-[20px] font-medium shadow-2xl bg-linear-to-r from-gray-900 to-gray-950  '>

                    <h1 className='text-white'>Sign in</h1>
                    <p className='mb-5 text-[15px] text-gray-600'>Enter your credentials to continue</p>

                    <form onSubmit={handleSubmit(handleLogFormSubmit)} >

                        <input {...register("email",{required:"email is required"})} type="email" placeholder="Email address" className='w-full border rounded-[10px] text-[15px] px-5 py-2' /> <br />
                        {errors.email && <p className='text-red-500 text-[15px] px-5'>{errors.email.message}*</p>} <br />


                        <input {...register("password",{required:"password is required",minLength:{value:6,message:"min 6 chars required"}})} type="password" placeholder="Password" className='w-full border rounded-[10px] text-[15px] px-5 py-2' /><br />
                        {errors.password && <p className='text-red-500 text-[15px] px-5'>{errors.password.message}*</p>}

                        <button className=' w-full border bg-lime-400 mt-5 rounded-[10px] text-[20px] text-black font-medium px-5 py-2 cursor-pointer active:scale-95 '>Sign in ➡️</button>

                        <p className=' mt-3 text-[15px] text-center text-gray-600'>Don't have an account ? <span onClick={() => { setToggle(false) }} className='text-lime-400 font-medium cursor-pointer'>Create one</span></p>

                    </form>

                </div>

            </div>

        </div>
    )
}

export default Login
