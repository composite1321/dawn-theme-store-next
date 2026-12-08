import React from 'react'

interface DetailsProps{
  content:string;
}
const Details:React.FC<DetailsProps> = ({content}) => {
  return (
    <p className='details-info-details css-text-body-1 my-4 lg:w-3/4'>
        {content}
    </p>  
  )
}

export default Details
