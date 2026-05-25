import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <>
      <div className='bg-[#f7f9fa] text-black py-4 px-8 flex-col items-center justify-center border-0 border-t border-black/10'>
        <div className='flex items-center'>
          <Image src="/logo1.svg" alt="Logo" width={60} height={60} priority />
          <span className='text-xl text-[#F76700] font-medium'>CreatorNest</span>
        </div>
        <p className="text-black/50 px-2 text-sm">
          Support creators you love, one donation at a time.
        </p>
        <div className='bg-black/10 h-px mx-2 my-4'></div>
        <div className='text-center text-black/50 text-sm'>© 2026 CreatorNest. All rights reserved.</div>
      </div>
    </>
  )
}

export default Footer