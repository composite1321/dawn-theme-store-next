import { ArticlePageComponents } from '@/components/article'
import { GlobalComponents } from '@/components/global'
import React from 'react'

const Page = () => {
  return (
    <GlobalComponents.Layout>
      <ArticlePageComponents.MainImage img='/assets/article-main.png'/>
      <ArticlePageComponents.ArticleComponents.Article />
    </GlobalComponents.Layout>
  )
}

export default Page
