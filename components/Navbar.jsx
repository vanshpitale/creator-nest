'use client';

import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { useSession, signIn, signOut } from "next-auth/react"

const Navbar = () => {
  const { data: session } = useSession();
  const [showdropdown, setshowdropdown] = useState(false)
  return (
    <nav className='text-white flex justify-between items-center px-8 h-16 border-0 border-b border-black/10 fixed z-10 w-full bg-white/80 backdrop-blur-sm'>
      <Link href="/">
        <div className='flex items-center'>
          <Image src="/logo1.svg" alt="Logo" width={60} height={60} priority />
          <span className='text-xl text-[#F76700] font-medium'>CreatorNest</span>
        </div>
      </Link>
      {/* <ul className='flex justify-between gap-4'>
        <li>Home</li>
        <li>About</li>
        <li>Projects</li>
        <li>Sign Up</li>
        <li>Login</li>
      </ul> */}

      <div className='relative'>
        {
          session && <>
            <button id="dropdownHoverButton" onClick={() => setshowdropdown(!showdropdown)} onBlur={() => {setTimeout(() => setshowdropdown(false), 250)}} data-dropdown-toggle="dropdownHover" data-dropdown-trigger="hover" className="inline-flex items-center justify-center text-white bg-[#F76700] box-border border border-transparent hover:bg-[#F76700]/80 shadow-xs font-medium leading-5 rounded-xl text-sm px-4 py-2 focus:outline-none cursor-pointer" type="button">
              Welcome {session.user.name}
              <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
            </button>

            <div id="dropdownHover" className={`z-10 ${showdropdown ? '' : 'hidden'} absolute left-2 bg-[#F76700] rounded-xl shadow-lg w-44`}>
              <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownHoverButton">
                <li>
                  <Link href="/dashboard" className="inline-flex items-center justify-center text-white bg-[#F76700] hover:bg-[#F76700]/80 font-medium leading-5 rounded-xl text-sm px-4 py-2 focus:outline-none cursor-pointer">Dashboard</Link>
                </li>
                <li>
                  <Link href={`/${session.user.username}`} className="inline-flex items-center justify-center text-white bg-[#F76700] hover:bg-[#F76700]/80 font-medium leading-5 rounded-xl text-sm px-4 py-2 focus:outline-none cursor-pointer">Your Page</Link>
                </li>
                <li>
                  <Link href="/settings" className="inline-flex items-center justify-center text-white bg-[#F76700] hover:bg-[#F76700]/80 font-medium leading-5 rounded-xl text-sm px-4 py-2 focus:outline-none cursor-pointer">Settings</Link>
                </li>
                <li>
                  <Link onClick={() => signOut()} href="#" className="inline-flex items-center justify-center text-white bg-[#F76700] hover:bg-[#F76700]/80 font-medium leading-5 rounded-xl text-sm px-4 py-2 focus:outline-none cursor-pointer">Sign out</Link>
                </li>
              </ul>
            </div>
          </>
        }
        {
          !session && (
            <Link href="/login">
              <button type="button" className="text-white bg-[#F76700] box-border border border-transparent hover:bg-[#F76700]/80 font-medium leading-5 rounded-xl text-sm px-4 py-2 focus:outline-none cursor-pointer">Login</button>
            </Link>
          )
        }
      </div>

    </nav>
  )
}

export default Navbar