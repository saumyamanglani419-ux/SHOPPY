import React from 'react';
import { MdOutlineCancel } from 'react-icons/md';

import { Button } from '.';
import { userProfileData } from '../data/dummy';
import { useStateContext } from '../contexts/ContextProvider';
import avatar from '../data/avatar.jpg';

const UserProfile = () => {
  const { currentColor, setIsClicked, initialState } = useStateContext();

  return (
    <div className="nav-item absolute right-1 top-16 bg-white dark:bg-[#20232A] p-8 rounded-2xl w-96 shadow-2xl border-1 border-color dark:border-gray-700 transition-all duration-300">
      <div className="flex justify-between items-center pb-2 border-b-1 border-color dark:border-gray-700">
        <p className="font-semibold text-lg dark:text-gray-200">User Profile</p>
        <Button
          icon={<MdOutlineCancel />}
          color="rgb(153, 171, 180)"
          bgHoverColor="light-gray"
          size="2xl"
          borderRadius="50%"
        />
      </div>
      <div className="flex gap-5 items-center mt-6 border-b-1 border-color dark:border-gray-700 pb-6">
        <img
          className="rounded-full h-24 w-24 object-cover border-2 border-gray-100 dark:border-gray-700 shadow-sm"
          src={avatar}
          alt="user-profile"
        />
        <div>
          <p className="font-semibold text-xl text-slate-900 dark:text-white"> Michael Roberts </p>
          <p className="text-gray-500 text-sm dark:text-gray-400"> Administrator </p>
          <p className="text-gray-400 text-sm font-semibold dark:text-gray-500"> info@shop.com </p>
        </div>
      </div>
      <div className="mt-4 max-h-[300px] overflow-y-auto pr-1">
        {userProfileData.map((item, index) => (
          <div key={index} className="flex gap-5 border-b-1 border-color dark:border-gray-700 p-4 hover:bg-light-gray dark:hover:bg-[#33373E] cursor-pointer rounded-xl transition-all duration-300">
            <button
              type="button"
              style={{ color: item.iconColor, backgroundColor: item.iconBg }}
              className="text-xl rounded-lg p-3 hover:bg-light-gray dark:hover:bg-[#42464D]"
            >
              {item.icon}
            </button>

            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
              <p className="text-gray-500 text-sm dark:text-gray-400"> {item.desc} </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5">
        <Button
          color="white"
          bgColor={currentColor}
          text="Logout"
          borderRadius="10px"
          width="full"
          onClick={() => {
            // eslint-disable-next-line no-console
            console.log('Logging out user...');
            setIsClicked(initialState);
          }}
        />
      </div>
    </div>

  );
};

export default UserProfile;
