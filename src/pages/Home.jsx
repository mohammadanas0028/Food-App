import React, { useContext, useState } from 'react'
import Nav from '../components/Nav'
import { Categories } from '../Category'
import { food_items } from '../food.js'
import Card from "../components/Card"
import { dataContext } from '../context/UserContext.jsx'
import { ImCross } from "react-icons/im";
import Card2 from '../components/Card2.jsx'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'


function Home() {

    let {cate, setCate, input, showCart, setShowCart} = useContext(dataContext)

    function filter(category) {
    console.log("Clicked Category:", category);

    if (category === "All") {
        setCate(food_items);
    } else {
        let newList = food_items.filter((item) => {
            console.log(item.food_category);
            return item.food_category === category;
        });

        console.log("Filtered Items:", newList);
        setCate(newList);
    }
}

let items = useSelector(state=>state.cart)
let subtotal = items.reduce((total, item)=>total+item.qty*item.price, 0)
let deliveryFee = 21
let taxes = subtotal*2.1/100
let total = Math.floor(subtotal+deliveryFee+taxes)

  return (
    <div className='bg-slate-200 w-full min-h-screen'>
        <Nav/>
        {!input?<div className='flex flex-wrap justify-center items-center gap-5 w-full'>
            {Categories.map((item)=>{
                return<div className='w-30 h-30 bg-white flex flex-col items-start gap-5 p-5 justify-start text-0.4xl font-bold text-gray-600 rounded-2xl shadow-2xl cursor-pointer hover:bg-green-200 transition-all duration-200' onClick={()=>filter(item.name)}>
                        {item.icon}
                        {item.name}
                    </div>
            })}
        </div>:null}
        <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-10 pb-10'>
            {cate.length>1?cate.map((item)=>(
                <Card name={item.food_name} image={item.food_image} price={item.price} id={item.id} type={item.food_type}/>
            )):
                <div className='text-center text-5xl text-green-700 font-semibold pt-10'>
                    No Dish Found!
                </div>
            }
        </div>
        <div className={`w-full md:w-120 h-full fixed top-0 right-0 bg-white shadow-3xl p-6 transition-all duration-500 flex flex-col items-center overflow-auto ${showCart?"translate-x-0":"translate-x-full"}`}>
            <header className='w-full flex justify-between items-center'>
                <span className='text-green-600 text-xl font-bold'>Order items</span>
                <ImCross className='text-green-600 text-xl font-bold w-6 h-6 cursor-pointer hover:text-gray-500 transition-all' onClick={()=>setShowCart(false)}/>
            </header>
            {items.length>0?<>
            <div className='w-full mt-8 flex flex-col gap-5'>
                {items.map((item)=>(
                    <Card2 name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty}/>
                ))}
            </div>
            <div className='w-full border-t-2 border-b-2 border-grey-400 mt-5 flex flex-col p-8'>
                <div className='w-full flex justify-between items-center'>
                    <span className='text-xl text-gray-600 font-semibold'>Food Price :</span>
                    <span className='text-green-600 font-semibold text-xl'>Rs. {subtotal}/-</span>
                </div>
                <div className='w-full flex justify-between items-center'>
                    <span className='text-xl text-gray-600 font-semibold'>Delivery Fee :</span>
                    <span className='text-green-600 font-semibold text-xl'>Rs. {deliveryFee}/-</span>
                </div>
                <div className='w-full flex justify-between items-center'>
                    <span className='text-xl text-gray-600 font-semibold'>Taxes :</span>
                    <span className='text-green-600 font-semibold text-xl'>Rs. {taxes}/-</span>
                </div>
            </div>
                <div className='w-full flex justify-between p-8 items-center'>
                    <span className='text-2xl text-gray-600 font-semibold'>Sub Total :</span>
                    <span className='text-green-600 font-semibold text-2xl'>Rs. {total}/-</span>
                </div>
                <button className='w-full p-3 rounded-2xl bg-green-700 text-xl text-white hover:bg-green-400 hover:text-black hover:border-2 transition-all' onClick={()=>{
                    toast.success("Order Placed...")
                }}>Place Order</button>
                </>:
                    <div className='text-center text-3xl text-green-600 font-semibold pt-10'>
                        Empty Cart!
                    </div>
                }
        </div>
    </div>
  )
}

export default Home