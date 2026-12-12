import { GlobalComponents } from '@/components/global'
import React from 'react'
import * as Intefaces from '@/controller/interfaces'
const Page:React.FC<Intefaces.IPageProps> = ({jwt}) => {
  return (
    <GlobalComponents.Layout jwt={jwt}>
      page
    </GlobalComponents.Layout>
  )
}

export default Page
