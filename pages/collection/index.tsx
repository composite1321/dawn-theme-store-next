import { CollectionComponents } from '@/components/collection'
import { GlobalComponents } from '@/components/global'
import React, { useEffect, useState } from 'react'
import * as Intefaces from '@/controller/interfaces'
import axios from 'axios'
const Page:React.FC<Intefaces.IPageProps> = ({jwt}) => {

  const [products,setProducts] = useState<Intefaces.IProduct[]>([])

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
    <GlobalComponents.Layout jwt={jwt} >
      <h1 className="css-text-desktop-h0 px-[80px] mt-[100px]">Tote Bags</h1>
      <CollectionComponents.NavComponents.Nav />
      <GlobalComponents.CarouselComponents.Carousel products={products} />
    </GlobalComponents.Layout>
  )
}

export default Page
