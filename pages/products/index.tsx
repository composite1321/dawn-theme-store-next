import { GlobalComponents } from '@/components/global'
import React, { useEffect, useRef, useState } from 'react'
import * as Interfaces from '@/controller/intefaces'
import axios from 'axios'
import { animateProducts } from '@/lib/animateProducts'
const Page = () => {

  const [products,setProducts] = useState<Interfaces.IProduct[]>([])
  const itemsRef = useRef<HTMLDivElement | null>(null)

  const fetchTmpProducts = async()=>{
    const res = await axios.get('/api/product?type=all')
    const data = await res.data
    setProducts(data.products)
  }

  useEffect(()=>{
    setTimeout(() => {
      fetchTmpProducts()
    }, 0);
    setTimeout(() => {
      animateProducts(itemsRef)
    }, 100);
  },[])

  return (
    <GlobalComponents.Layout>
      <h1 className='css-text-desktop-h0 text-center pt-[50px]'>Products</h1>
      <div ref={itemsRef} className='products-items flex flex-wrap justify-center pt-[100px] pb-[150px] gap-5'>
        {products && products.map((p:Interfaces.IProduct) => <GlobalComponents.ProductsComponents.Item key={`products-product-key-${p.id}`} {...p} />)}
      </div>
      <GlobalComponents.CarouselComponents.Carousel products={products} />
    </GlobalComponents.Layout>
  )
}

export default Page
