import { GlobalComponents } from '@/components/global'
import { SearchComponents } from '@/components/search'
import React from 'react'

const Page = () => {
  return (
    <GlobalComponents.Layout>
      <SearchComponents.Search />
    </GlobalComponents.Layout>
  )
}

export default Page
