import React from 'react'

const Quantity = () => {
  return (
    <div>
      <h3 className="css-text-desktop-h3 font-bold my-4">Quantity</h3>
      <div className='details-quantity flex gap-1'>
        <div className="details-quantity-item w-12 h-12 flex justify-center items-center border-1 border-neutral-300">-</div>
        <div className="details-quantity-item w-12 h-12 flex justify-center items-center border-1 border-neutral-300">1</div>
        <div className="details-quantity-item w-12 h-12 flex justify-center items-center border-1 border-neutral-300">+</div>
      </div>
    </div>
  )
}

export default Quantity
