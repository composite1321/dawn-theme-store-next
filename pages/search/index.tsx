import { GlobalComponents } from '@/components/global'
import { SearchComponents } from '@/components/search'
import React from 'react'
import * as Interfaces from '@/controller/interfaces'
const Page:React.FC<Interfaces.IPageProps> = ({jwt}) => {
  return (
    <GlobalComponents.Layout jwt={jwt}>
      <SearchComponents.Search />
    </GlobalComponents.Layout>
  )
}

export default Page
