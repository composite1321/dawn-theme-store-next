import { CartComponents } from '@/components/cart'
import { GlobalComponents } from '@/components/global'
import React from 'react'

const Page = () => {
  return (
    <GlobalComponents.Layout>
      <CartComponents.ItemsComponents.Items />
      <CartComponents.Summary />
    </GlobalComponents.Layout>
  )
}

export default Page
