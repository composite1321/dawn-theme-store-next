import { CollectionComponents } from '@/components/collection'
import { GlobalComponents } from '@/components/global'
import React from 'react'

const Page = () => {
  return (
    <GlobalComponents.Layout>
      <h1 className="css-text-desktop-h0 px-[80px] mt-[100px]">Tote Bags</h1>
      <CollectionComponents.NavComponents.Nav />
      <GlobalComponents.CarouselComponents.Carousel />
    </GlobalComponents.Layout>
  )
}

export default Page
