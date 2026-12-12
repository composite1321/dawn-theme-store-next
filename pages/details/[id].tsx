import { DetailsComponents } from '@/components/details';
import { GlobalComponents } from '@/components/global'
import React from 'react'
import * as Interfaces from '@/controller/interfaces'
interface PageProps{
  id:string;
}
const Page:React.FC<PageProps & Interfaces.IPageProps> = ({id,jwt}) => {
  return (
    <GlobalComponents.Layout jwt={jwt} >
      <div className="flex justify-between items-start">
        <DetailsComponents.ImageComponents.Images imgs={[
          `/assets/details-1.png`,
          `/assets/details-2.png`,
          `/assets/details-3.png`,
          `/assets/details-4.png`,
          `/assets/details-5.png`,
          `/assets/details-6.png`,
          `/assets/details-7.png`,
          `/assets/details-8.png`,
        ]} />
        <DetailsComponents.InfoComponents.Info /> 
      </div>
      <DetailsComponents.Feature 
        img='/assets/details-feature.png'
        title='A new kind of bag.'
        content='Unexpected shapes with smart details, functionality, a new luxury feel with a contemporary price point.'
      />
      <div className="flex justify-between items-start">
        <DetailsComponents.TextFeature title='Free Shipping' content='Unexpected shapes with smart details, functionality, a new luxury feel with a contemporary price point.' />
        <DetailsComponents.TextFeature title='Hassle-Free Exchanges' content='Exchanges are free. Try from the comfort of your home. We will collect from your home, work or an alternative address. ' />
      </div>
      <GlobalComponents.CarouselComponents.Carousel />
    </GlobalComponents.Layout>
  )
}

export default Page


export async function getStaticPaths() {
  const paths = Array.from({ length: 20 }).map((_, index) => ({
    params: {
      id: String(index + 1),
    },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  return {
    props: {
      id: params.id,
    },
  };
}
