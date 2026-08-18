import React from 'react'
import image1 from "../assets/image1.webp"
import { RiDeleteBin7Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { DecrementQty, IncrementQty, RemoveItem } from '../redux/cartSlice';

function Card2({name, id, price, image, qty}) {

    let dispatch = useDispatch()

  return (
    <div className='w-full h-30 p-2 shadow-lg flex justify-between'>
        <div className='w-[60%] h-full flex gap-3'>
            <div className='w-[60%] h-full overflow-hidden'>
                <img src={image} alt="" className='object-cover rounded-2xl'/>
            </div>
            <div className='w-[50%] h-full flex flex-col gap-5'>
                <div className='text-lg text-gray-600 font-semibold'>{name}</div>
                <div className='w-[80%] h-12 bg-slate-400 flex rounded-2xl overflow-hidden shadow-lg font-semibold text-green-700 border-2 border-green-700 text-xl'>
                    <button className='w-[30%] h-full bg-white cursor-pointer flex justify-center items-center hover:bg-gray-300' onClick={()=>{qty>1?dispatch(DecrementQty(id)):1}}>-</button>
                    <span className='w-[40%] h-full bg-slate-300 flex justify-center items-center'>{qty}</span>
                    <button className='w-[30%] h-full bg-white cursor-pointer flex justify-center items-center hover:bg-gray-300' onClick={()=>{dispatch(IncrementQty(id))}}>+</button>
                </div>
            </div>
        </div>
        <div className='flex flex-col justify-start items-end gap-4'>
            <span className='text-xl text-green-700 font-semibold'>Rs. {price}/-</span>
            <RiDeleteBin7Line className='w-8 h-8 text-red-500 cursor-pointer' onClick={(()=>dispatch(RemoveItem(id)))}/>
        </div>
    </div>
  )
}

export default Card2