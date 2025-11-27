import React from 'react'
import { FaHeart } from 'react-icons/fa'
import { IoMdHome } from 'react-icons/io'
import { IoSearch } from 'react-icons/io5'
import { RiPlayListFill } from 'react-icons/ri'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='w-full h-[80px] bg-black fixed bottom-0 md:top-0 text-white flex justify-around md:justify-center items-center
    gap-[50px] p-[10px] z-30 rounded-t-[30px] '>
      <Link to = "/">
        <IoMdHome className='w-[25px] h-[25px]'/>
      </Link>
      <Link to={"/search"}>
         <IoSearch className='w-[25px] h-[25px]'/>
       </Link>
       <Link to={"/playlist"}>
        <RiPlayListFill className='w-[25px] h-[25px]'/>
       </Link>
         <Link to={"/liked"}>
        <FaHeart className='w-[25px] h-[25px]'/>
        </Link>
    </div>
  )
}

export default Nav