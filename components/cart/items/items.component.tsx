import React from 'react'
import Title from './title.component'
import Item from './item.component'
import Header from './header.component'

const Items = () => {
  return (
    <div className='cart-items'>
      <Title />
      <Header />
      <div className='py-12'>
        {Array.from(Array(10).keys()).map((k:number) => <Item key={`cart-item-key-${k}`} id={k} />)}   
      </div>
    </div>
  )
}

export default Items
