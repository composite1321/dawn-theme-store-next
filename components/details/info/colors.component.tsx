import React from 'react'

interface ColorsProps{
    items:string[];
}
const Colors:React.FC<ColorsProps> = ({items}) => {
  return (
    <div className='details-colors my-4'>
      <p className="css-text-body-1 font-bold my-4">Color</p>
      <div className="details-details-breadcrumb flex gap-3 flex-wrap">
        {items && items.map((i:string)=> <div className='w-1/4 text-center border-1 border-neutral-600 rounded-full py-2 px-5'>{i}</div>)}
      </div>
    </div>
  )
}

export default Colors
