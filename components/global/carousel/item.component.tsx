import React from 'react'
import * as Intefaces from '@/controller/interfaces'
import Image from 'next/image'

interface ItemProps{
  itemRef:HTMLDivElement
  product:Intefaces.IProduct
}
const Item:React.FC<Intefaces.IProduct & ItemProps> = ({itemRef,product}) => {
  
  return (
    <div ref={itemRef} className='carousel-item relative top-0 left-0 min-w-[25%] max-w-[25%] mx-[20px]'>
      <div className="carousel-item-img-wrapper relative top-0 left-0">
        {product?.img_url && <Image className='w-[100%]' src={product?.img_url} width={400} height={400} alt='carousel-item-img' />}
        <div className="carousel-item-breadcrumb bg-neutral-600 text-white p-2 font-bold rounded-l-lg absolute top-12 right-0">In Stock {product?.in_stock}</div>
      </div>
      <h3 className="css-text-desktop-h3 font-bold">{product?.name}</h3>
      <h3 className="css-text-desktop-h3 text-neutral-600">{product?.price}$</h3>
      <button className="block w-[100%] py-2 bg-neutral-600 rounded-md hover:bg-neutral-300 hover:text-black  transition-all font-bold text-white cursor-pointer">Buy</button>
    </div>
  )
}

export default Item
