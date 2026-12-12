import { ArticlePageComponents } from '@/components/article'
import { GlobalComponents } from '@/components/global'
import React from 'react'
import * as Interfaces from '@/controller/interfaces'
const Page:React.FC<Interfaces.IPageProps> = ({jwt}) => {
  return (
    <GlobalComponents.Layout jwt={jwt} >
      <ArticlePageComponents.MainImage img='/assets/article-main.png'/>
      <ArticlePageComponents.ArticleComponents.Article />
    </GlobalComponents.Layout>
  )
}

export default Page
