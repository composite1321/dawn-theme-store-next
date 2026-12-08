import React from 'react'
import Details from './details.component'
import Title from './title.component'
import Colors from './colors.component'
import Quantity from './quantity.component'
import Buttons from './buttons.component'
import Accordion from './accordion/accordion.component'
import { faAddressBook, faClipboard, faDiamond, faShare } from '@fortawesome/free-solid-svg-icons'

const Info = () => {
  return ( 
    <div className='details-info lg:w-1/2 lg:pr-12 pl-6'>
        <Title title='Brick' />
        <Colors items={[
          `Cashmere Rose`,
          `Chocolate`,
          `Jade`,
          `Denim`,
          `Dry Rose`,
          `Earth`,
        ]} />
        <Quantity />
        <Buttons />
        <Details content="Inspired by the structural boxy form and shape of a brick, which lends its name, the bag is perfectly sized for your everyday essentials, from a large phone to your wallet and lipstick." />
        <Accordion items={[
          {
            icon:faClipboard,
            title:"Materials",
            content:"Hand-crafted from Italian cow leather. Ultrasuede interior. Comes with a detachable and adjustable shoulder strap."
          },
          {
            icon:faAddressBook,
            title:"Address",
            content:"Hand-crafted from Italian cow leather. Ultrasuede interior. Comes with a detachable and adjustable shoulder strap."
          },
          {
            icon:faShare,
            title:"Share",
            content:"Hand-crafted from Italian cow leather. Ultrasuede interior. Comes with a detachable and adjustable shoulder strap."
          },
          {
            icon:faDiamond,
            title:"Dimensions",
            content:"Hand-crafted from Italian cow leather. Ultrasuede interior. Comes with a detachable and adjustable shoulder strap."
          }
        ]} />
    </div>
  )
}

export default Info
