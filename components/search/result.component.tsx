import React from 'react'
import { GlobalComponents } from '../global'
import * as Intefaces from '@/controller/interfaces'

interface ResultProps{
  items:Intefaces.IProduct[];
}

const Result:React.FC<ResultProps> = ({items}) => {
  return (
    <div className='search-result flex justify-center flex-wrap gap-3'>
      {items && items.map((i:Intefaces.IProduct) => <GlobalComponents.ProductsComponents.Item key={`search-result-item-key-${i.id}`} {...i} />)}
    </div>
  )
}

export default Result
