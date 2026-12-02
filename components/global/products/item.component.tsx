import Image from 'next/image'
import React from 'react'
import * as Iterfaces from '@/controller/intefaces'


const Item:React.FC<Iterfaces.IProduct> = ({id,name,price,in_stock,img_url,description}) => {
  return (
    <div className='product lg:w-[20%]'>
      <div className="product-img-wrapper relative top-0 left-0">
        {img_url && <Image src={img_url} width={400} height={400} alt='product-img' />}
        <div className="product-breadcrumb bg-neutral-600 text-white p-2 font-bold rounded-l-lg absolute top-12 right-0">In Stock {in_stock}</div>
      </div>
      <h3 className="css-text-desktop-h3 font-bold">{name}</h3>
      <h3 className="css-text-desktop-h3 text-neutral-600">{price}$</h3>
      <button className="block w-[100%] py-2 bg-neutral-600 rounded-md hover:bg-neutral-300 hover:text-black  transition-all font-bold text-white cursor-pointer">Buy</button>
    </div>
  )
} 

export default Item
