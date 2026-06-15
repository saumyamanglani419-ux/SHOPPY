import React from 'react';
import { MdOutlineCancel } from 'react-icons/md';

import { Button } from '.';
import { chatData } from '../data/dummy';
import { useStateContext } from '../contexts/ContextProvider';

const Chat = () => {
  const { currentColor } = useStateContext();

  return (
    <div className="nav-item absolute right-5 md:right-52 top-16 bg-white dark:bg-[#20232A] p-8 rounded-2xl w-96 shadow-2xl border-1 border-color dark:border-gray-700 transition-all duration-300">
      <div className="flex justify-between items-center pb-2 border-b-1 border-color dark:border-gray-700">
        <div className="flex gap-3 items-center">
          <p className="font-semibold text-lg dark:text-gray-200">Messages</p>
          <button type="button" className="text-white text-xs rounded-md p-1 px-2 font-semibold bg-orange-500 animate-pulse">
            5 New
          </button>
        </div>
        <Button
          icon={<MdOutlineCancel />}
          color="rgb(153, 171, 180)"
          bgHoverColor="light-gray"
          size="2xl"
          borderRadius="50%"
        />
      </div>
      <div className="mt-5 max-h-[350px] overflow-y-auto pr-1">
        {chatData?.map((item, index) => (
          <div key={index} className="flex items-center gap-5 border-b-1 border-color dark:border-gray-700 p-3 leading-8 cursor-pointer hover:bg-light-gray dark:hover:bg-[#33373E] rounded-xl transition-all duration-300">
            <div className="relative">
              <img
                className="rounded-full h-10 w-10 object-cover"
                src={item.image}
                alt={item.message}
              />
              <span
                style={{ background: item.dotColor }}
                className="absolute inline-flex rounded-full h-2.5 w-2.5 right-0 -top-1 border-2 border-white dark:border-[#20232A]"
              />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-900 dark:text-white leading-snug">{item.message}</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm truncate w-48">{item.desc}</p>
              <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">{item.time}</p>
            </div>
          </div>
        ))}
        <div className="mt-5">
          <Button
            color="white"
            bgColor={currentColor}
            text="See all messages"
            borderRadius="10px"
            width="full"
          />
        </div>
      </div>
    </div>
  );
};

export default Chat;
