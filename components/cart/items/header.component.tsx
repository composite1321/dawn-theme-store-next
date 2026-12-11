import React from 'react'

const Header = () => {
  return (
    <div className='flex justify-between items-center border-b-1 border-neutral-300'>
      <p className='xl:w-1/2'>Product</p>
      <p className='xl:w-1/4'>Quantity</p>
      <p className='xl:w-1/48'>Total</p>
    </div>
  )
}

export default Header
