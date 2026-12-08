import React from 'react'

interface PriceProps{
    price:number;
}
const Price:React.FC<PriceProps> = ({price}) => {
  return (
    <h2 className='css-desktop-h1'>
      {price}
    </h2>
  )
}

export default Price
