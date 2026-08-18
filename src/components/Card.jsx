import React from "react";
import image1 from "../assets/image1.webp";
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from "react-redux";
import { AddItem } from "../redux/cartSlice";
import { toast } from "react-toastify";

function Card({name, image, id, price, type}) {

  let dispatch = useDispatch()

  return (
    <div className="w-70 h-90 bg-white p-3 rounded-3xl flex flex-col gap-3 shadow-2xl hover:border-3 border-green-500 transition-all">
      <div className="w-full h-[65%] overflow-hidden rounded-2xl ">
        <img src={image} alt="image" className="object-cover" />
      </div>
      <div className="text-2xl font-semibold">{name}</div>
      <div>
        <div className="w-full flex justify-between items-center">
          <div className="text-lg font-bold text-green-700">Rs. {price}/-</div>
          <div className="flex justify-center items-center gap-2 text-green-700 text-lg font-semibold">
            {type==="veg"?<LuLeafyGreen />:<GiChickenOven />}<span>{type}</span>
          </div>
        </div>
          <button className="w-full p-3 rounded-4xl font-bold bg-green-500 text-black hover:bg-green-300 transition-all cursor-pointer hover:border-2" onClick={()=>{dispatch(AddItem({id: id, name: name, price: price, image: image, qty: 1}));
          toast.success("Items Added!")}
        } >Add to Cart</button>
      </div>
    </div>
  );
}

export default Card;
