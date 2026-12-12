import { CartComponents } from '@/components/cart'
import { GlobalComponents } from '@/components/global'
import React, { useEffect, useState } from 'react'
import * as Interfaces from '@/controller/interfaces'
import axios from 'axios'
const Page:React.FC<Interfaces.IPageProps> = ({jwt}) => {
  const [products,setProducts] = useState<Interfaces.IProduct[]>([])

  const fetchTmpProducts = async()=>{
    const res = await axios.get('/api/product?type=all')
    const data = await res.data
    setProducts(data.products)
  }

  useEffect(()=>{
    setTimeout(() => {
      fetchTmpProducts()
    }, 0);
  },[])
  
  return (
    <GlobalComponents.Layout jwt={jwt}>
      <div className='px-[80px]'>
        <CartComponents.ItemsComponents.Items />
        <CartComponents.Summary />
        <GlobalComponents.CarouselComponents.Carousel products={products}/>
        <GlobalComponents.CarouselComponents.Carousel products={products}/>
      </div>
    </GlobalComponents.Layout>
  )
}

export default Page
