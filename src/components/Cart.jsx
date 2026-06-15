import React from 'react';
import { MdOutlineCancel } from 'react-icons/md';
import { AiOutlinePlus, AiOutlineMinus } from 'react-icons/ai';

import { useStateContext } from '../contexts/ContextProvider';
import { cartData } from '../data/dummy';
import { Button } from '.';

const Cart = () => {
  const { currentColor } = useStateContext();

  return (
    <div className="bg-half-transparent backdrop-blur-sm w-full fixed nav-item top-0 right-0 z-[10000]">
      <div className="float-right h-screen duration-300 ease-in-out dark:text-gray-200 transition-all dark:bg-[#20232A] bg-white md:w-400 p-8 shadow-2xl border-l-1 border-color dark:border-gray-700">
        <div className="flex justify-between items-center pb-4 border-b-1 border-color dark:border-gray-700">
          <p className="font-semibold text-xl bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent dark:from-sky-400 dark:to-indigo-400">Shopping Cart</p>
          <Button
            icon={<MdOutlineCancel />}
            color="rgb(153, 171, 180)"
            bgHoverColor="light-gray"
            size="2xl"
            borderRadius="50%"
          />
        </div>
        <div className="overflow-y-auto max-h-[60vh] mt-4 pr-1">
          {cartData?.map((item, index) => (
            <div key={index}>
              <div>
                <div className="flex items-center leading-8 gap-5 border-b-1 border-color dark:border-gray-700 p-4 hover:bg-light-gray dark:hover:bg-[#33373E] rounded-xl transition-all duration-300">
                  <img className="rounded-lg h-24 w-24 object-cover shadow-sm" src={item.image} alt="" />
                  <div className="flex-1">
                    <p className="font-semibold text-slate-950 dark:text-white">{item.name}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">{item.category}</p>
                    <div className="flex justify-between mt-2 items-center">
                      <p className="font-bold text-slate-900 dark:text-white">{item.price}</p>
                      <div className="flex items-center border-1 border-color dark:border-gray-600 rounded-md overflow-hidden bg-gray-50 dark:bg-[#33373E]">
                        <p className="p-2 border-r-1 dark:border-gray-600 border-color text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer transition-colors"><AiOutlineMinus /></p>
                        <p className="px-3 text-slate-800 dark:text-white font-medium">1</p>
                        <p className="p-2 border-l-1 border-color dark:border-gray-600 text-green-500 hover:bg-green-50 dark:hover:bg-green-950/30 cursor-pointer transition-colors"><AiOutlinePlus /></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 mb-6">
          <div className="flex justify-between items-center text-gray-500 dark:text-gray-400">
            <p>Sub Total</p>
            <p className="font-bold text-slate-900 dark:text-white">₹890</p>
          </div>
          <div className="flex justify-between items-center mt-3 text-gray-800 dark:text-white font-semibold">
            <p>Total</p>
            <p className="font-extrabold text-xl text-slate-900 dark:text-white">₹890</p>
          </div>
        </div>
        <div className="mt-5">
          <Button
            color="white"
            bgColor={currentColor}
            text="Place Order"
            borderRadius="10px"
            width="full"
          />
        </div>
      </div>
    </div>
  );
};

export default Cart;
