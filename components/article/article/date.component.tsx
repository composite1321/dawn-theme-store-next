import React from 'react'

interface DateProps{
    date:string;
}

const Date:React.FC<DateProps> = ({date}) => {
  return (
    <p className='css-text-body-1 font-bold'>
      {date}
    </p>
  )
}

export default Date
