import { BlogComponents } from '@/components/blog'
import { GlobalComponents } from '@/components/global'
import React from 'react'
import * as Interfaces from '@/controller/interfaces'
const Page:React.FC<Interfaces.IPageProps> = ({jwt}) => {
  return (
    <GlobalComponents.Layout jwt={jwt} >
      <div className='blog-main p-[80px]'>
        <BlogComponents.Feature 
          img='/assets/blog-main.png'
          title='The Mlouye origin story'
          date='AUGUST 2021'
          content='Innovation being the key factor alongside aesthetic, Mlouye has brought unexpected shapes with smart details, functionality and a new luxury feel with a contemporary price point.'
          className='w-[100%] mb-3 text-center'
        />
        <div className="flex gap-3">
          <BlogComponents.Feature 
            img='/assets/inner-blog-1.png'
            title='Introducint Stormi'
            date='AUGUST 2021'
            content={`“Stormi is Objet d'art with its unique and sculptural design inspired by nature’s favorite form - swirl. It is the form of constant movement and transmitting energy from galactic scales...`}
            className='2xl:w-1/2'
          />
          <BlogComponents.Feature 
            img='/assets/inner-blog-2.png'
            title='Introducing the latest creation in our Pleated Collection'
            date='AUGUST 2021'
            content={`Introducing the latest creation in our Pleated Collection, Brick presents an architectural elegance. Its front face showcases folded leather with zigzag edges – an evolution of the technique and craftsmanship....`}
            className='2xl:w-1/2'
          />
        </div>
      </div>
    </GlobalComponents.Layout>
  )
}

export default Page
