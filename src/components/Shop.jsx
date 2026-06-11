import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Shop = () => {

    let [products, setProducts] = useState([])

    let api = async () => {

        try {

            let res = await axios.get('https://dummyjson.com/products')
            console.log(res.data.products)
            setProducts(res.data.products)

        } catch (error) {

            console.log(error)

        }

    }

    useEffect(() => {

        api()

    }, [])


    return (


        <div className='py-20 px-50 bg-linear-to-r from-gray-900 to-gray-950'>

            <h1 className='text-4xl text-white font-medium'>All Products</h1>
            <p className='text-gray-500 font-medium'>30 products found</p>

            <div className='border-2 border-gray-500 mt-10 p-5 rounded-2xl'>

                <input type="text" placeholder='🔍Search product' className='w-150 border border-gray-500 text-white font-medium rounded-2xl p-2' />
                <input type="text" placeholder='All categories' className=' border border-gray-500 text-white font-medium rounded-2xl p-2 ml-5' />
                <input type="text" placeholder='Featured' className=' border border-gray-500 text-white font-medium rounded-2xl p-2 ml-5' />

            </div>

            <div className=' mt-5 py-5 flex flex-wrap justify-center overflow-auto gap-5'>


                {
                    products.map((value) => {

                        return <div className=' border border-gray-500 rounded-[18px] w-50 bg-linear-to-r from-gray-900 to-gray-950 hover:border-lime-400 hover:border-2'>

                            <div className='bg-white rounded-tl-2xl rounded-tr-2xl '>
                                <img className='h-30 w-full object-contain' src={value.thumbnail} alt="" />
                            </div>

                            <div className='p-2 border rounded-[18px] outline-none'>

                                <h1 className='text-gray-500 font-medium text-[12px]'>{value.category}</h1>

                                <h1 className='text-white'>{value.title} </h1>

                                <h1 className='text-yellow-300'>*****</h1>

                                <div className='bg-white h-0.5'></div>

                                <div className='mt-2 flex  justify-between '>

                                    <h1 className='text-lime-400'>${value.price}</h1>

                                    <button className='bg-lime-400 px-2 rounded-[10px]'>🛒Add</button>

                                </div>

                            </div>

                        </div>
                    })
                }


            </div>


        </div>
    )
}

export default Shop
