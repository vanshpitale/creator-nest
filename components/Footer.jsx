import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <div className='bg-[#f7f9fa] text-black px-4 h-48 flex items-center justify-center border-0 border-t border-black/10'>
      <div className='flex items-center'>
        <Image src="/logo1.svg" alt="Logo" width={60} height={60} priority />
        <span className='text-xl text-[#F76700] font-medium'>CreatorNest</span>
      </div>
    </div>
  )
}

export default Footer