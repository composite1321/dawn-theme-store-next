import React from 'react'
import Title from './title.component'
import Date from './date.component'
import Share from './share.component'
import Content from './content.component'
import Images from './images.component'
import List from './list.component'
import Link from './link.component'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'

const Article = () => {
  return (
    <div className='article-content xl:w-2/5 mx-auto'>
      <Title title='Introducing the latest creation in our Pleated Collection'/>
      <Date  date='AUGUST 2021'/>
      <Share />
      <Content content={[
        `Introducing the latest creation in our Pleated Collection, Brick presents an architectural elegance.`,
        `Its front face showcases folded leather with zigzag edges – an evolution of the technique and craftsmanship. A tonal logo accents the bottom of the bag. Inspired by the structural boxy form and shape of a brick, which lends its name, the bag is perfectly sized for your everyday essentials, from a large phone to your wallet and lipstick.`,
        `It features a detachable, adjustable strap so can be worn as a crossbody or shoulder bag, or as a top handle design. A practical magnetic closure secures your belongings.`
      ]} />
      <Images img='/assets/article-feature.png' />
      <List content={[
        `Hand-crafted from Italian cow leather. Ultrasuede® interior.`,
        `Comes with a detachable and adjustable shoulder strap. `,
        `w:19 X h:11 X d:5.5 cm (7.5 X 4.5 X 2.2 in) `
      ]} />
      <Link className='underline block my-4 mr-auto hover:text-neutral-300' href='/products' content='View product' />
      <Link className='underline block w-fit mx-auto my-4 hover:text-neutral-300' href='/blog' content='Back to blog' icon={faArrowLeft} />
    </div>
  )
}

export default Article
