import React from 'react'

const Buttons = () => {
  return (
    <div>
      <button className="block lg:w-[77%] my-2 py-2 border-1 border-black hover:text-white hover:bg-black transition-all cursor-pointer">Add To Cart</button>
      <button className="block lg:w-[77%] my-2 py-2 border-1 border-black bg-black text-white hover:bg-white hover:text-black transition-all cursor-pointer">Buy It Now</button>
    </div>
  )
}

export default Buttons
