import React from 'react'

const Summary = () => {
  return (
    <div className='cart-summary pt-12 text-right border-t-1 border-neutral-300'>
      <p className='css-text-body-1 font-bold'>Subtotal 100$</p>
       <p className="css-text-body-1">Taxes and shipping calculated at checkout</p>
       <button className="my-2 py-2 px-[150px] bg-black text-white font-bold border-1 border-black hover:text-black hover:bg-white transition-all cursor-pointer">Checkout</button>
    </div>
  )
}

export default Summary
