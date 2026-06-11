import React, { useContext, useState } from 'react'
import { Mystore } from '../Mystore'
import { useForm } from 'react-hook-form'

const Register = () => {


    let { toggle, setToggle ,registereduser , setRegisteredUser } = useContext(Mystore)

    let {register , handleSubmit , reset , formState:{errors , isValid}} = useForm({mode:"onChange"})

    let handleRegFormSubmit = (data) => {

        let arr = [...registereduser,data]
        setRegisteredUser(arr)
        localStorage.setItem("reg users",JSON.stringify(arr))
        alert("Registeration Succesfull")
        reset()
    }    


    return (

        <div className=' h-screen flex items-center justify-center bg-black'>

            <div className='text-gray-500'>

                <h1 className='text-center text-3xl text-white'>⚡Sky <span className='text-lime-400'>Mart</span></h1> <br />

                <div className='w-100 border p-8 text-2xl rounded-[10px] bg-linear-to-r from-gray-900 to-gray-950 '>

                    <h1 className='text-white' >Create account</h1>
                    <p className='mb-5 text-[15px]'>Join SkyMart and start shopping</p>

                    <form onSubmit={handleSubmit(handleRegFormSubmit)} >


                        <input {...register("name",{required:"name is required"})} type="text" placeholder="Full Name" className=' w-full border rounded-[10px] text-[15px] px-5 py-2' /> <br />
                        {errors.name && <p className='text-red-500 text-[15px] px-5'>{errors.name.message}*</p>} <br />


                        <input {...register("email",{required:"email is required"})} type="email" placeholder="Email address" className='w-full border rounded-[10px] text-[15px] px-5 py-2' /> <br />
                        {errors.email && <p className='text-red-500 text-[15px] px-5'>{errors.email.message}*</p>} <br />

                        <input {...register("password",{required:"password is required",minLength:{value:6,message:"min 6 chars required"}})} type="password" placeholder="Password (min 6 chars)" className='w-full border rounded-[10px] text-[15px] px-5 py-2' /> <br />
                        {errors.password && <p className='text-red-500 text-[15px] px-5'>{errors.password.message}*</p>} <br />

                        <button className=' w-full border bg-lime-400 mt-5 rounded-[10px] text-[20px] text-black font-medium px-5 py-2 cursor-pointer active:scale-95 '>Create Account ➡️</button>

                        <p className=' mt-3 text-[15px] text-center'>Already have an account? <span onClick={() => { setToggle(true) }} className='text-lime-400 font-medium cursor-pointer'>Sign in</span></p>
                    </form>

                </div>

            </div>

        </div>
    )
}

export default Register
