import Link from 'next/link'
import React from 'react'

const Title = () => {
  return (
    <div className='py-12 flex justify-between items-center'>
      <h2 className="css-text-desktop-h0">Your Cart</h2>
      <Link className='underline' href="/products">Continue Shopping</Link>
    </div>
  )
}

export default Title
