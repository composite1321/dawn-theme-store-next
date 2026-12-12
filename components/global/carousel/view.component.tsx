import React from 'react'
import * as Intefaces from '@/controller/interfaces'
import Item from './item.component'


interface ViewProps{
  viewRef:HTMLDivElement
  itemRef:HTMLDivElement
  products:Intefaces.IProduct[]
}

const View:React.FC<ViewProps> = ({products,viewRef,itemRef}) => {
  return (
    <div ref={viewRef} className='carousel-view py-5 flex justify-start items-start'>
      {products && products.map((p:Intefaces.IProduct,i:number) => <Item key={`carousel-item-key-${i}`} product={p} itemRef={i === 0 ? itemRef : undefined}  />)}
    </div>
  )
}

export default View 
