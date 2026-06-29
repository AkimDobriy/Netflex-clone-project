import React from 'react'
import logo from "../assets/logo.png"
import search from "../assets/search_icon.svg"
import bell from "../assets/bell_icon.svg"
import profile from "../assets/profile_img.png"
import caret from "../assets/caret_icon.svg"
import { Link } from 'react-router-dom'


function Navbar() {
  return (
    <>
        <nav className='w-full px-[6%] py-5 flex items-center justify-between fixed text-[14px] from-black/70 to-transparent z-[1]'>
          <div className='flex items-center gap-x-[50px]'>
            <img src={logo} alt="" className='w-[90px]'/>

            <ul className='text-white flex list-none gap-5'>
              <li>
                <Link to="/">Home</Link>
              </li>
               <li>
                <Link to="/">TV Shows</Link>
              </li>
               <li>
                <Link to="/">Movies</Link>
              </li>
               <li>
                <Link to="/">New & Popular</Link>
              </li>
               <li>
                <Link to="/">Browse by Languages</Link>
              </li>
            </ul>
          </div>
          <div className='flex items-center text-white gap-5'>
            <img src={search} alt="" />
            <p>Children</p>
            <img src={bell} alt="" />
            <img src={profile} alt="" />
            <img src={caret} alt="" />
          </div>
        </nav>
    </>
  )
}

export default Navbar