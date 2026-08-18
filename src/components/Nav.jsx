import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { LuShoppingBag } from "react-icons/lu";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux'

function Nav() {

    let {input, setInput, cate, setCate, showCart, setShowCart} = useContext(dataContext)
    useEffect(()=>{
        let newList = food_items.filter((item)=>item.food_name.includes(input) || item.food_name.toLowerCase().includes(input))
        setCate(newList)
    }, [input])

    let items = useSelector(state=>state.cart)

  return (
    <div className='w-full h-25 flex justify-between items-center px-5 md:px-10'>
        <div className='w-12 h-12 bg-white flex justify-center items-center rounded-xl shadow-2xl'>
            <MdFastfood className='w-8 h-8 text-green-700'/>
        </div>
        <form className='w-[50%] h-[60%] bg-white flex items-center px-5 gap-5 rounded-4xl shadow-2xl md:w-[70%]' onSubmit={(e)=>e.preventDefault()}>
            <IoSearch className='text-green-700 w-5 h-5 shadow-2xl'/>
            <input type="text" placeholder='Search items...' className='w-full outline-none text-xl' onChange={(e)=>setInput(e.target.value)} value={input}/>
        </form>
        <div className='w-12 h-12 bg-white flex justify-center items-center rounded-xl shadow-2xl relative' onClick={()=>setShowCart(true)}>
            <span className='absolute top-0 right-0 text-green-700 font-bold text-xl'>{items.length}</span>
            <LuShoppingBag className='w-8 h-8 text-green-700 cursor-pointer'/>
        </div>
    </div>
  )
}

export default Nav